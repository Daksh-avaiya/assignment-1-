
function getResponse(message) {
    message = message.toLowerCase();

    if (message.includes("hello") || message.includes("hi")) {
        return "Hello! Welcome to City Hospital. How can I help you?";
    }

    else if (message.includes("doctor")) {
        return "We have specialists in Cardiology, Orthopedics, Pediatrics, Dermatology, and General Medicine.";
    }

    else if (message.includes("appointment")) {
        return "Appointments can be booked from 9:00 AM to 6:00 PM at the reception or online.";
    }

    else if (message.includes("emergency")) {
        return "Our emergency department is open 24 hours a day, 7 days a week.";
    }

    else if (message.includes("timing") || message.includes("hours")) {
        return "The hospital is open 24/7, while OPD timings are from 9:00 AM to 5:00 PM.";
    }

    else if (message.includes("ambulance")) {
        return "You can call our ambulance service at 108 or 9876543210.";
    }

    else if (message.includes("address") || message.includes("location")) {
        return "City Hospital is located near Central Bus Stand, Ahmedabad.";
    }

    else if (message.includes("contact")) {
        return "You can contact us at 9876543210 or email care@cityhospital.com.";
    }

    else if (message.includes("bye")) {
        return "Thank you for contacting City Hospital. Take care!";
    }

    else {
        return "Sorry, I couldn't understand your question. Please ask about doctors, appointments, timings, ambulance, or contact details.";
    }
}

module.exports = {
    getResponse
};