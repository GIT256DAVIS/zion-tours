# Zion Tours Website

A lightweight, responsive tourism website for **Zion Tours**, based in Kabale and focused on tours in Kabale, Rubanda and Kisoro districts in Uganda.

## Project files

- `index.html` — website structure and content
- `styles.css` — colours, layout and responsive design
- `script.js` — mobile menu, booking form and donation enquiry form
- `site-config.js` — business contact details
- `assets/zion-logo.svg` — original gorilla-head Zion Tours logo
- `assets/gorilla-highlands.svg` — original hero illustration
- `assets/local-guide.svg` — original about-section illustration

## Open the website in VS Code

1. Extract the ZIP file.
2. Open **Visual Studio Code**.
3. Select **File → Open Folder**.
4. Choose the `zion-tours-website` folder.
5. Open `index.html`.

For automatic browser refreshing, install the **Live Server** extension in VS Code. Right-click `index.html` and select **Open with Live Server**.

You can also preview the website without an extension by double-clicking `index.html`.

## Important setup before hosting

Open `site-config.js` and replace:

```javascript
whatsappNumber: "256700000000",
phoneDisplay: "+256 700 000 000",
email: "hello@ziontours.ug",
```

Use the official Zion Tours number and email address. The WhatsApp number must contain digits only and must include Uganda’s `256` country code.

## Edit tour information

Open `index.html` and search for:

- `Signature destinations`
- `Tours shaped around you`
- `Demonstration campaigns`
- `Frequently asked questions`

Replace the demonstration community campaigns with verified groups before publishing. Add the group’s legal name, location, purpose, target, approved account and accountability process.

## Forms

This version is a static front-end website:

- The tour enquiry form prepares a WhatsApp message.
- The donation enquiry form opens email, or WhatsApp when email is not configured.
- It does **not** directly receive card or Mobile Money payments.

For online payments, connect a verified payment provider and implement secure server-side payment verification. Do not place private payment keys in JavaScript or HTML.

## Hosting options

### Netlify

1. Sign in to Netlify.
2. Choose **Add new site → Deploy manually**.
3. Drag the entire `zion-tours-website` folder into the upload area.

### GitHub Pages

1. Create a new GitHub repository.
2. Upload all project files.
3. Open **Settings → Pages**.
4. Select the main branch and root folder.
5. Save and wait for the published URL.

### cPanel

1. Compress the files or use the supplied ZIP.
2. Open **File Manager** in cPanel.
3. Enter `public_html`.
4. Upload and extract the files.
5. Ensure `index.html` is directly inside `public_html`.

## Recommended production additions

- Official domain name
- SSL/HTTPS
- Real photographs owned or licensed by Zion Tours
- Privacy policy, booking terms and cancellation policy
- Verified reviews
- Secure payment integration
- Analytics and Search Console
- A small backend or form service for storing enquiries
