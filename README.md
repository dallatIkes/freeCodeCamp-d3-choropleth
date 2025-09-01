# Choropleth Map — freeCodeCamp Challenge Solution

This repository contains my solution to the **freeCodeCamp Data Visualization Certification – Choropleth Map** challenge. It renders a county-level choropleth of the United States, coloring each county by the percentage of adults with a bachelor’s degree or higher, and includes an interactive tooltip and a legend to meet the FCC user stories.

---

## Data Sources
- Education data (percentage of adults 25+ with bachelor’s or higher), keyed by FIPS:
  https://cdn.freecodecamp.org/testable-projects-fcc/data/choropleth_map/for_user_education.json
- US counties topology (TopoJSON):
  https://cdn.freecodecamp.org/testable-projects-fcc/data/choropleth_map/counties.json

---

## Technologies Used
- HTML5 for structure
- CSS3 for modern styling
- JavaScript (ES6+)
- D3.js (v7) for scales, paths, and SVG rendering
- topojson-client (v3) to convert TopoJSON to GeoJSON features

---

## Features
- County-level choropleth colored by education percentage
- Interactive tooltip showing county name, state, and exact percentage
- Legend that explains the color scale
- Accessible attributes required by the FCC tests (data-fips, data-education, id="legend", etc.)

---

## Project Structure
```
.  
├─ index.html        (page shell; includes D3, topojson, and scripts)  
├─ style.css         (styling for layout, map, legend, and tooltip)  
└─ app.js            (data loading, map rendering, scales, legend, tooltip)
```

---

## How It Works
1. Load both JSON files in parallel (TopoJSON for county shapes and education stats keyed by FIPS).
2. Convert the counties TopoJSON to GeoJSON features using topojson.feature.
3. Compute the color domain from min/max of the education percentage and build a color scale.
4. Draw one SVG path per county, set data attributes, and fill using the color scale.
5. Add a legend that reflects the color thresholds or gradient.
6. Show a tooltip on hover with county name, state, and percentage; hide it on mouseout.

## Demo

You can view the live version of this project here:    
**[Chropleth Map Live App](https://dallatikes.github.io/freeCodeCamp-d3-choropleth/)**


## Running Locally
- Clone or download the repository.
- Open index.html directly in a modern browser (the data is served from a CDN, so no special server is required).
- Optional: to run the freeCodeCamp tests locally, include their testing bundle in index.html as documented by FCC.



## FreeCodeCamp User Stories
This project implements the required user stories for the Choropleth Map challenge, including:
- A title and description describing the chart.
- Counties colored according to the associated data.
- A legend describing the color scale.
- Interactive tooltips that display county-specific information, including the education percentage.



## Notes
- The map uses a sequential blue color scheme by default; you can customize the palette or thresholds in app.js.
- Tooltips and legend styles can be adjusted in style.css to match different themes (light/dark).
