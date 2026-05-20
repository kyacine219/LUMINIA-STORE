# **App Name**: Lumina Order Form

## Core Features:

- Terms & Conditions Display: Render read-only terms and conditions in a styled card, highlighting key policies for users.
- Product Selection Grid: A visual grid displaying available products (dresses) with prices and an interface for selection (checkboxes or radio buttons).
- Customer Information Capture: Input fields for full name, phone numbers (main and WhatsApp), Wilaya/Commune, Instagram handle, and additional notes, with required field indicators.
- Delivery Preference Selection: Radio buttons allowing customers to choose between 'Bureau ZR EXPRESS' (Office) or 'DOMICILE' (Home) delivery.
- Client-side Form Validation: Validate all required fields, including specific format validation for Algerian phone numbers, prior to submission.
- Firestore Order Submission: Upon valid submission, prevent default, construct a JSON object including selected products and customer data, append a server timestamp and 'pending' status, and write it as a new document to the 'orders' Firestore collection.
- Order Confirmation & Tracking ID: After successful submission, hide the form and display a success message along with a generated tracking ID (Firestore document ID) and prevent further submissions.

## Style Guidelines:

- Overall color scheme is light and elegant, evoking a premium boutique feel. Background color: A very light, desaturated rose/mauve (#F6F3F5), providing a soft canvas for the content.
- Primary interactive color: An elegant, muted plum (#854766), used for essential elements like text, buttons, and form highlights, offering clear legibility against the light background.
- Accent color: A soft, yet distinct magenta (#C270C2), used sparingly for highlights, selections, or call-to-action elements, drawing attention without being overpowering.
- Main font: 'PT Sans' (sans-serif) for its modern yet warm character, suitable for both headlines and body text to maintain a clean, friendly, and approachable feel throughout the form.
- Minimalist, line-art style icons where necessary to maintain the elegant and uncluttered aesthetic, such as for checkboxes, radio buttons, or subtle indications within the delivery options.
- Mobile-first responsive design, ensuring optimal viewing and interaction across devices, with content gracefully adapting to smaller screens. Form sections are clearly delineated, and a sticky 'Submit' button remains conveniently accessible at the bottom of the viewport on scroll.
- Subtle, smooth transitions for form element interactions and content visibility changes (e.g., when showing the success message after form submission), enhancing the user experience without introducing distractions.