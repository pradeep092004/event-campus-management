const PDFDocument = require('pdfkit');
const Registration = require('../models/Registration');
const path = require('path');
const fs = require('fs');

// @desc    Generate and download certificate
// @route   GET /api/certificates/:eventId
// @access  Private
const generateCertificate = async (req, res) => {
    try {
        const eventId = req.params.eventId;
        const studentId = req.user._id;

        const registration = await Registration.findOne({ event_id: eventId, student_id }).populate('student_id', 'name').populate('event_id', 'event_name date');

        if (!registration || !registration.attendance) {
            return res.status(400).json({ message: 'Student did not attend or registration not found' });
        }

        // Create PDF
        const doc = new PDFDocument({
            layout: 'landscape',
            size: 'A4',
        });

        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `attachment; filename=Certificate_${registration.event_id.event_name}.pdf`);

        doc.pipe(res);

        // Certificate Background and border
        doc.rect(20, 20, doc.page.width - 40, doc.page.height - 40).stroke();

        doc.fontSize(40).text('CERTIFICATE OF PARTICIPATION', { align: 'center', margin: 50 });
        doc.moveDown();

        doc.fontSize(20).text('This is to certify that', { align: 'center' });
        doc.moveDown();

        doc.fontSize(30).fillColor('blue').text(`${registration.student_id.name}`, { align: 'center' });
        doc.moveDown();

        doc.fontSize(20).fillColor('black').text(`has successfully participated as a ${registration.role} in`, { align: 'center' });
        doc.moveDown();

        doc.fontSize(30).fillColor('purple').text(`${registration.event_id.event_name}`, { align: 'center' });
        doc.moveDown();

        const eventDate = new Date(registration.event_id.date).toLocaleDateString();
        doc.fontSize(20).fillColor('black').text(`held on ${eventDate}.`, { align: 'center' });

        doc.end();

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { generateCertificate };
