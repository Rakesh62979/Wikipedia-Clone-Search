let searchInputEl = document.getElementById("searchInput")
let searchResultsEl = document.getElementById("searchResults");
let spinnerEl = document.getElementById("spinner")

function createAndAppend(result) {
    // resultcontainer
    let {
        title,
        link,
        description
    } = result;
    let resultContainer = document.createElement("div")
    resultContainer.classList.add("result-item");
    searchResultsEl.appendChild(resultContainer);
    //br

    // anchor--href element 
    let anchorEl = document.createElement("a");
    anchorEl.classList.add("result-title")
    anchorEl.textContent = title;
    anchorEl.href = link;
    anchorEl.target = "_blank";
    searchResultsEl.appendChild(anchorEl);
    //br
    let brElement = document.createElement('br');
    searchResultsEl.appendChild(brElement);


    let LinkEl = document.createElement('a');
    LinkEl.classList.add("result-url");
    LinkEl.href = link;
    LinkEl.target = "_blank";
    LinkEl.textContent = link;
    searchResultsEl.appendChild(LinkEl);
    // description 

    let descriptionEl = document.createElement("p");
    descriptionEl.classList.add("line-description");
    descriptionEl.textContent = description;
    searchResultsEl.appendChild(descriptionEl)
}

function displayResults(searchResults) {
    spinnerEl.classList.toggle("d-none");

    for (let result of searchResults) {
        createAndAppend(result);
    }
}





function searchWikipedia(event) {
    if (event.key === "Enter") {
        spinnerEl.classList.toggle("d-none");
        searchResultsEl.textContent = ""
        let searchInput = searchInputEl.value;
        let url = "https://apis.ccbp.in/wiki-search?search=" + searchInput;
        let options = {
            method: "GET"
        };
        fetch(url, options)
            .then(function(response) {
                return response.json();
            })
            .then(function(jsonData) {
                let {
                    search_results
                } = jsonData;
                displayResults(search_results);
            });
    }
}


searchInputEl.addEventListener("keydown", searchWikipedia);