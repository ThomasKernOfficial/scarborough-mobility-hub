# Scarborough Mobility Hub

A lightweight, responsive resource directory for a University of Toronto Scarborough CITB01 community-based research project on mobility and transportation.

## Design concept

**A neighbourhood resource portal:** a warm, contemporary civic-design system using deep blue, teal, muted green and warm neutral backgrounds. The home page acts as a concise orientation point; the three directory pages provide practical service details, clear eligibility and coverage notes, and links to the organizations responsible for each programme.

The site is built with plain HTML, CSS and JavaScript. There is no build step, framework, database or backend.

## Website structure

- `index.html` — Home / About and three category entry points
- `accessible-transportation.html` — Community transportation, Wheel-Trans and conventional TTC information
- `food-services.html` — Home meal delivery, community meals and food-bank resources
- `cycling.html` — ArcGIS map placeholder and cycling organizations / infrastructure resources
- `sources.html` — Research sources, verification notes and limitations
- `assets/css/styles.css` — Responsive styling, layout, focus states and reduced-motion support
- `assets/js/main.js` — Mobile navigation, service search / category filtering and ArcGIS embeddable-component initialization
- `assets/js/config.js` — Single location for the ArcGIS Web Map item ID and display settings
- `assets/images/scarborough-greenway-hero.jpg` — AI-generated illustrative hero image (not a photograph of a verified Scarborough location)

## Preview locally

The simplest approach is to run a small local web server from this directory. This avoids browser restrictions that can affect local iframe behaviour.

### macOS / Linux

1. Open Terminal.
2. Change into the project directory:

   ```bash
   cd scarborough-mobility-hub
   ```

3. Start a local server:

   ```bash
   python3 -m http.server 8000
   ```

4. Open [http://localhost:8000](http://localhost:8000) in your browser.
5. Stop the server with `Ctrl+C` when finished.

You can also open `index.html` directly in a browser for a quick static preview. The local server is recommended when testing the ArcGIS iframe.

## Add your ArcGIS Online Web Map

This version uses Esri's **ArcGIS embeddable map component** (`arcgis-embedded-map`). ArcGIS's embed snippet contains a script loader plus a custom HTML element; it is not a single iframe URL. The project already loads the component script on `cycling.html`, so you only need to edit the configuration file.

1. Open `assets/js/config.js`.
2. Set the map's item ID, portal URL, centre and scale. The supplied map is already entered as the starting configuration:

   ```js
   window.SCARBOROUGH_HUB_CONFIG = {
     arcgis: {
       itemId: "531a88079ef344fabbface0a9ff3b057",
       portalUrl: "https://utoronto.maps.arcgis.com",
       theme: "light",
       legendEnabled: true,
       basemapGalleryEnabled: true,
       timeBarEnabled: true,
       center: "-79.20159665624848,43.76642907769235",
       scale: "72223.819286"
     }
   };
   ```

3. Save the file and refresh `cycling.html` on your local server.

The map component is sized by the responsive map panel in the site stylesheet. You do not need to copy the `<script>` or `<arcgis-embedded-map>` snippet into the page manually. The ArcGIS item and its sharing settings must allow the intended audience to view it. An organization-only map may work for signed-in University of Toronto users but remain unavailable to public visitors; test the map in a private/incognito browser window before publishing.

To disable optional controls, change the corresponding setting (`legendEnabled`, `basemapGalleryEnabled` or `timeBarEnabled`) to `false`. To adjust the initial view, update `center` and `scale` using the values supplied by ArcGIS.

## Publish free with GitHub Pages

1. Create a GitHub repository (for example, `scarborough-mobility-hub`).
2. Upload the contents of this project directory to the repository root. Keep the `assets` folder structure intact.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)` folder, then save.
6. GitHub Pages will provide a public URL after deployment. Revisit **Settings → Pages** for the published address.

## Publish free with Netlify

1. Sign in to Netlify and choose **Add new site → Import an existing project** to connect a GitHub repository, or use Netlify Drop to upload this project folder.
2. Set the publish directory to the project root (the folder containing `index.html`). No build command is required.
3. Deploy. Netlify will provide a public URL and allow a custom site name.

## Accessibility and usability notes

The first version includes:

- Semantic page landmarks, meaningful headings and a skip link.
- Keyboard-operable navigation, visible focus indicators and labelled search / filter controls.
- Responsive desktop, tablet and mobile layouts.
- An accessible mobile navigation control that exposes its expanded state.
- Text labels in addition to colour for service types.
- Descriptive alternative text for the illustrative hero image.
- Reduced-motion support.
- An ArcGIS embeddable map component configured from a single JavaScript settings file.

Before public launch, test with keyboard-only navigation, screen-reader software, browser zoom at 200%, and representative mobile devices. Check contrast for any later colour or content changes. The website is designed with WCAG 2.2 AA principles in mind; it has not been independently certified.

## Content maintenance

The source register in `sources.html` lists the official provider pages used for the first version. Directory information was checked on **November 18, 2026**. Service details, fees, hours, boundaries and schedules can change. Before publication, the project team should:

- Reconfirm all phone numbers and email addresses.
- Recheck each provider's service boundary and eligibility requirements.
- Confirm all listed fees and whether a programme is accepting new clients.
- Ask whether providers can support residents with limited mobility who live outside their published catchment.
- Recheck cycling hub addresses, entrances and drop-in schedules.
- Confirm the ArcGIS map item ID, public sharing permissions and initial map view.

Unknown details are labelled as not published / requiring confirmation rather than estimated. The directory is for signposting only, is not an endorsement or eligibility decision, and is not an emergency service.

## Project note

This first version is a static front-end prototype. It does not collect personal information, accept service applications, provide real-time provider availability or store user searches.
