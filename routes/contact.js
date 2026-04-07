const express = require('express');
const nodemailer = require('nodemailer');
const router = express.Router();

// Nodemailer Transporter Setup
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'aimtechimxstudio@gmail.com',
        pass: 'jpnh esdf lzab nvgo'
    }
});

// Contact API Endpoint
router.post('/contact', async (req, res) => {
    const { name, email, phone, projectType, message } = req.body;

    try {
        const studioMailOptions = {
            from: 'aimtechimxstudio@gmail.com',
            to: 'aimtechimxstudio@gmail.com',
            subject: `New Request from ${name} - ${projectType}`,
            html: `
                <h3>New Contact Request</h3>
                <p><strong>Name:</strong> ${name}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
                <p><strong>Project Type:</strong> ${projectType}</p>
                <p><strong>Message:</strong></p>
                <p>${message}</p>
            `
        };

        const userMailOptions = {
            from: 'aimtechimxstudio@gmail.com',
            to: email,
            subject: 'Thank you for contacting Aimax Studio!',
            html: `
                <h3>Hello ${name},</h3>
                <p>Thank you for your kind response and for reaching out to Aimax Studio. We have received your request regarding <strong>${projectType}</strong>.</p>
                <p>Our team will review your project details and get back to you shortly.</p>
                <br>
                <p>Best Regards,</p>
                <p><strong>Aimax Studio Team</strong></p>
            `
        };

        await transporter.sendMail(studioMailOptions);
        await transporter.sendMail(userMailOptions);

        res.status(200).json({ success: true, message: 'Emails sent successfully!' });
    } catch (error) {
        console.error('Error sending emails:', error);
        res.status(500).json({ success: false, message: 'Process failed. Please try again.' });
    }
});

module.exports = router;
