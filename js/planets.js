// API: 
// https://api.visibleplanets.dev/v3?latitude=12&longitude=-981

// Card Template:
    // <div class="entry" id="">
    // 	<figure>
    //         <img src="" alt="" />
    // 	<figcaption></figcaption>
    // 	</figure>
    // </div>

$(document).ready(function() {
    // Initialize dialog (hidden by default)
    $("#dialog").dialog({
        autoOpen: false,
        modal: true,
        width: 400
    });

    // Fetch planet data from the API
    $.getJSON('data/planets.json')
        .done(function(json) {
            const planets = json.data; // array of planet objects

            planets.forEach((planet, index) => {
                // build image path from name
                const imgName = planet.name.toLowerCase();
                const imgPath  = `./images/${imgName}.png`;

                // create card dynamically
                const card = `
                    <div class="entry" data-index="${index}">
                        <figure>
                            <img src="${imgPath}" alt="${planet.name}">
                            <figcaption>${planet.name}</figcaption>
                        </figure>
                    </div>
                `;
                $("#planets-container").append(card);
            });

            // delegate click events to the dynamically‑created cards
            $(document).on("click", ".entry", function () {
                const idx    = $(this).data("index");
                const planet = planets[idx];

                $(".name").text(planet.name);
                $(".constellation").text(planet.constellation);
                $(".altitude").text(planet.altitude);
                $(".azimuth").text(planet.azimuth);

                $("#dialog").dialog("open");
            });
        })
        .fail(function() {
            console.error('Error fetching planet data.');
        });
});
