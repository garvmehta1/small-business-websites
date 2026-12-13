# Small business websites

[**Explore all three live demos ↗**](https://garvmehta1.github.io/small-business-websites/)

Three responsive front-end projects by [Garv Mehta](https://github.com/garvmehta1). Each one gives visitors a different way to plan a visit or start an enquiry. The brands, project stories, schedules and prices are fictional.

| [Bloom Bakehouse](https://garvmehta1.github.io/small-business-websites/bloom/) | [Tempo Studio](https://garvmehta1.github.io/small-business-websites/tempo/) | [Forma](https://garvmehta1.github.io/small-business-websites/forma/) |
| --- | --- | --- |
| ![Coffee at Bloom](https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=640&h=420&fit=crop&q=75) | ![Training at Tempo](https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=640&h=420&fit=crop&q=75) | ![Interiors at Forma](https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=640&h=420&fit=crop&q=75) |
| Filter a café menu, adjust a basket and copy a pickup request. | Save weekly classes, compare billing periods and copy a schedule. | Explore interiors and turn a floor area and finish level into a project brief. |
| [Café source](bloom/) | [Gym source](tempo/) | [Studio source](forma/) |

## Run locally

With Python 3 installed, run these commands in a terminal.

```sh
git clone https://github.com/garvmehta1/small-business-websites.git
cd small-business-websites
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://localhost:8000/). The sites use plain HTML, CSS and JavaScript. There is no package installation or build step. Photos and fonts load from the internet.

## Adapt a demo

| File | What to edit |
| --- | --- |
| [bloom/menu.js](bloom/menu.js) | Product names, rupee prices, categories, photos and pickup windows |
| [tempo/planner.js](tempo/planner.js) | Weekly schedule, instructors, monthly prices and quarterly discount |
| [forma/studio.js](forma/studio.js) | Project gallery, sample rates, finish multipliers and budget range |
| [base.css](base.css) and [common.js](common.js) | Shared layout, dialog behaviour, INR formatting and draft copying |

Each project has its own `index.html` and `style.css`. Keep the shared files one level above the project folder when deploying it separately. Update the footer link to point to your own homepage.

## Test the main flows

- **Bloom** · Filter by Bakery and add two butter croissants. The total should be ₹300. Reload, change the pickup window and preview the request.
- **Tempo** · Save Strength Lab on Monday and reopen My week after a reload. Switch to quarterly billing. The Base plan should display ₹4,317 for three months.
- **Forma** · Open The Courtyard House and use its floor area. The calculator should show 1,850 sq ft. Changing the finish should update the range and the brief.

## Demo boundaries

The basket and class list use browser storage on the current device. Visitors can edit and copy a draft. There is no order submission, booking system, payment processing or lead collection. Budget figures are examples. Before a real launch, replace the sample content, verify pricing and image rights, and connect the business’s approved order or enquiry channel.

Photography from [Unsplash](https://unsplash.com/license). Fonts from [Google Fonts](https://fonts.google.com/). Hosted on GitHub Pages.
