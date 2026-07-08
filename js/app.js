fetch("js/tholkappiyam.json")
    .then(res => res.json())
    .then(data => {

        const verses = data.Tolkappiyam.Verse;
        const intro  = data.Tolkappiyam.Introduction;

        const grouped = {};

        verses.forEach(v => {

            if (!grouped[v.Division])
                grouped[v.Division] = {};

            if (!grouped[v.Division][v.Chapter])
                grouped[v.Division][v.Chapter] = {};

            if (!grouped[v.Division][v.Chapter][v.VerseNo])
                grouped[v.Division][v.Chapter][v.VerseNo] = [];

            grouped[v.Division][v.Chapter][v.VerseNo].push(v);

        });

        createAccordion(grouped,intro);

    });

function createAccordion(data,intro) {

    const container = document.getElementById("accordion");

   // Introduction accordion
if (intro) {

    const introDetails = document.createElement("details");
    introDetails.open = true;

    const introSummary = document.createElement("summary");
    introSummary.textContent = intro.Title;

    introDetails.appendChild(introSummary);

    intro.Description.split("\n").forEach(line => {

        if (line.trim() === "") return;

        const div = document.createElement("div");
        div.className = "original";
        div.textContent = line;

        introDetails.appendChild(div);

    });

    container.appendChild(introDetails);
}


    const chapterVideos = {
        "நூன்மரபு": "QPYHX-vgKLM",
        "மொழிமரபு": ["cvICzajG-w8", "JQPh8W_jlaQ"],
        "பிறப்பியல்": "QndbMaL3nFM",
        "புணரியல்": "y-E1dyHtShk",
        "தொகை மரபு": "Re1neO5XYgI",
        "உருபியல்": "hoTDXSqimOk",
        "உயிர் மயங்கியல்": "SwWi4d9GNdU",
        "புள்ளி மயங்கியல்": "DYRiKj9hKZM",
        "குற்றியலுகரப் புணரியல்": "33wMxpUKjbM",
        "கிளவியாக்கம்": ["T41uGrDkOiU","8iOaKPuzQ2k"],
        "வேற்றுமையியல்": "ELyXh93y3nI",
        "வேற்றுமை மயங்கியல்": "jCji7R9H8uY",
        "விளி மரபு": "sa1CuthYAV4",
        "பெயரியல்": "sWUoCLAyX9M",
        "வினையியல்": "7ufS5wp6m9o",
        "இடையியல்": "tubWrrg1M_0",
        "உரியியல்": "Lio-N73WViw",
        "எச்சவியல்": "odF6Z24Bzl8",
        "அகத்திணையியல்": ["q4Rk_jwOlg4","-yNTRELq-pg","pEyWAsn7svk"],
        "புறத்திணையியல்": "GArulwqSfok",
        "களவியல்": ["JEg4xdv8h6U","NMkLP1GPfME","WBHO8NE4qk4","VDjbBmpCGWE"],
        "கற்பியல்": "W3J8u9Up19k",
        "பொருளியல்": "FZh-0zpnpJ0",
        "மெய்ப்பாட்டியல்": "W3J8u9Up19k",
        "உவமயியல்": "FZh-0zpnpJ0",
        "செய்யுளியல்": "u0mlPieTlxM",
        "மரபியல்": "armdWWaxX9c"
    };

    Object.keys(data).forEach(division => {

        const divisionDetails = document.createElement("details");
        divisionDetails.open = true;

        const divisionSummary = document.createElement("summary");
        divisionSummary.innerText = division;

        divisionDetails.appendChild(divisionSummary);

        Object.keys(data[division]).forEach(chapter => {

            const chapterDetails = document.createElement("details");
            chapterDetails.className = "chapter";

            const chapterSummary = document.createElement("summary");
            chapterSummary.innerText = chapter;

            chapterDetails.appendChild(chapterSummary);

            const verses = data[division][chapter];

            Object.keys(verses).forEach(vno => {

                const verseDiv = document.createElement("div");
                verseDiv.className = "verse";

                const title = document.createElement("h3");
                verseDiv.appendChild(title);

                verses[vno].forEach((line, index) => {

                    const txt = document.createElement("div");
                    txt.className = "line";
                    verseDiv.appendChild(txt);

                    const org = document.createElement("div");
                    org.className = "original";

                    if (index + 1 === verses[vno].length) {
                        org.innerHTML = line.Text + " <strong>" + vno + "</strong>";
                    } else {
                        org.innerText = line.Text;
                    }

                    verseDiv.appendChild(org);

                    const roman = document.createElement("div");
                    roman.className = "roman";
                    verseDiv.appendChild(roman);

                });

                chapterDetails.appendChild(verseDiv);

            });

            // Videos
            const videos = chapterVideos[chapter];

            if (videos) {

                const videoDiv = document.createElement("div");
                videoDiv.className = "chapter-video";

                const videoList = Array.isArray(videos) ? videos : [videos];

                videoList.forEach((video,index) => {

                    videoDiv.innerHTML += `
                        <div class="video-item">
                            <a href="https://www.youtube.com/watch?v=${video}" target="_blank">
                                <img src="https://img.youtube.com/vi/${video}/hqdefault.jpg"
                                     width="240"
                                     height="160"
                                     alt="Watch on YouTube">
                            </a>&nbsp;
                        </div>
                    `;

                });

                chapterDetails.appendChild(videoDiv);
            }

            divisionDetails.appendChild(chapterDetails);

        });

        container.appendChild(divisionDetails);

    });

}