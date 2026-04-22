/**
 * Data Catalog Project Starter Code - SEA Stage 2
 *
 * This file is where you should be doing most of your work. You should
 * also make changes to the HTML and CSS files, but we want you to prioritize
 * demonstrating your understanding of data structures, and you'll do that
 * with the JavaScript code you write in this file.
 *
 * The comments in this file are only to help you learn how the starter code
 * works. The instructions for the project are in the README. That said, here
 * are the three things you should do first to learn about the starter code:
 * - 1 - Change something small in index.html or style.css, then reload your
 *    browser and make sure you can see that change.
 * - 2 - On your browser, right click anywhere on the page and select
 *    "Inspect" to open the browser developer tools. Then, go to the "console"
 *    tab in the new window that opened up. This console is where you will see
 *    JavaScript errors and logs, which is extremely helpful for debugging.
 *    (These instructions assume you're using Chrome, opening developer tools
 *    may be different on other browsers. We suggest using Chrome.)
 * - 3 - Add another string to the titles array a few lines down. Reload your
 *    browser and observe what happens. You should see a fourth "card" appear
 *    with the string you added to the array, but a broken image.
 *
 */

/*const FRESH_PRINCE_URL =
  "https://www.tagvenue.com/resize/202509/3c/8f/fit-900-600;101477-somemore-la-room-oIPW0SVp.jpg";
const CURB_POSTER_URL =
  "https://m.media-amazon.com/images/M/MV5BZDY1ZGM4OGItMWMyNS00MDAyLWE2Y2MtZTFhMTU0MGI5ZDFlXkEyXkFqcGdeQXVyMDc5ODIzMw@@._V1_FMjpg_UX1000_.jpg";
const EAST_LOS_HIGH_POSTER_URL =
  "https://static.wikia.nocookie.net/hulu/images/6/64/East_Los_High.jpg";
*/
  



// Your final submission should have much more data than this, and
// you should use more than just an array of strings to store it all.

let cafes = [
{name: "Somemore LA", image: "https://cdn.corner.inc/place-photo/AcJnMuE3O-a_CGHfo2UaqefmUjMcf9X-nN7q-YLSgZM4x63euseJE_TNT5b9sfOdUR-Q_izQNK5oDCH5d3HZuXXZQWEssKmorvV1cWcO22MC6gbiRox96Bo-riCQPHgVJAylz8Ygxfti97Z_S6ZnZ-lqoeEnHVA95b1ZgYw2DpKbqJ1YQa3F.jpeg", address: "2717 W Olympic Blvd #106, Los Angeles, CA 90006", rating: "4.5/5" }, 
{name: "Mellow Tea Studios", image:"https://s3-media0.fl.yelpcdn.com/bphoto/1SH8Mq96XdZw5JfpHGYXsg/348s.jpg", address: "1808 S Pacific Coast Hwy, Redondo Beach, CA 90277", rating: "4/5" },
{name: "Dol cafe", image:"https://lh3.googleusercontent.com/gps-cs-s/APNQkAGtRkpnRhVKYmhnBIadAGpaBtS9V0Dg6qwEKrLIoQeE7037uVJL99Ebc9fREQFpxe2QxY7A6OiOlRKKeYkZmQTcb18lVQB7i30uY0sF97k0XYP5G8ANBBbURlZL5ouofAHGpdbNHgUzfell=s680-w680-h510-rw", address: "2021 W Redondo Beach Blvd UNIT A, Gardena, CA 90247", rating: "3/5" },
{name: "Nook", image:"https://lh3.googleusercontent.com/gps-cs-s/APNQkAHMRH9-1RNJ2ce_--b2TPeUQPon6rbeBr3-_Vq3pNbIdPWMptF2iYlNi01vWcHE-U_Jat7Lr_Sbyq46fKdmAqM9yXrOAaG8iHMVIPYUkfPA7xpf0sFcVQTbQ4VKjT4RsOCqT82Hiw=s680-w680-h510-rw", address: "980 W 190th St, Suite B1, Torrance, CA 90502 ", rating: "4/5" },
{name: "Soft", image:"https://lh3.googleusercontent.com/gps-cs-s/APNQkAG1WX7kM-wQkHhRx2m6wTWvv2JiH45NvvmIcbO54cmGb5-UL7kCZ7ss-OGW8ArliMoouOldUfsKnnh7K1HsoFwdXy3v7bQf6poi4aKdxGi9nOJDBjxb77Eu-Zegev15x3n-RV3PNMgoQT1Z=s680-w680-h510-rw", address: "12947 Hawthorne Blvd, Hawthorne, CA 90250", rating: "3/5" },
{name: "Cafe Pruvia", image:"https://lh3.googleusercontent.com/gps-cs-s/APNQkAFQwEZ5rfbTRtg4J336JVpDH7AHWNaZar0Mf3r7ehVVgOwQ7462J-WnSFpKSxk_eab7WX1GHYCUSOzi7douTpWhP3EL8ZJS0rx1WNvd1TB_8n7gBGv_PI6K_mFglxpqBvwFkjT5=s680-w680-h510-rw", address: "1610 W Redondo Beach Blvd #11, Gardena, CA 90247", rating: "3/5" },
{name: "MAI Coffee & Tea House", image:"https://lh3.googleusercontent.com/gps-cs-s/APNQkAHWWOPN4mQovcLBfLqYewrG2wKOLq432dtwoQHFQ2Ta394WyrL5qblEm-i4Y4y88iNbpEGRF0wss9vfAUI5NL8GNr3w1p9FrhUJUNAtsN7q2Fc0pTypTB8cNg2h-fGfA42qubjH8G8cHSZr=s680-w680-h510-rw", address: "1630 W Redondo Beach Blvd, Gardena, CA 90247", rating: "4.5/5" },
{name: "Urth Cafe", image:"https://lh3.googleusercontent.com/gps-cs-s/APNQkAFqvR6sQEscHub44zOw3EKelySsEuqgnrJkwg1eGIVKsgKxX3XDDzhvJEka-qhrKXPn5vZC8MwQS4V_5QCEaBZ9-og_Z0hxriGCoXGoaY7U-gOU9_u8Nb8LdQF48uAJJGRhEi5jRg=s680-w680-h510-rw", address: "4940 W 147th St, Hawthorne, CA 90250", rating: "4/5" },
{name: "La La Land Cafe", image:"https://lh3.googleusercontent.com/gps-cs-s/APNQkAEHKYuvMvaWcrndqveuqfyKM-r544FjBLoW01rGfUdDdIeLbVIW4dOkHIwhfP_gv-Mh9wgr-ba_kIcySdJ8cstxSk1XJ0DEWlIR4WhIUG2tTQuJqCqJheZ71grcbIVwsh0QtoPM7Sa41aDl=s680-w680-h510-rw", address: "1189 The Grove Dr Suite G Building S10, Los Angeles, CA 90036", rating: "3/5" },
{name: "Qamaria Yemeni Coffee Co.", image:"https://lh3.googleusercontent.com/gps-cs-s/APNQkAHzVpqYrxpWS0lBkKvLh9lFgffI6lJR6fdaJq_0sStvOXxzKxuaMeo0-VfrFuPulO1WUXDZwx1cVF596erPYbH3fxqcdhRAMmLlqmryxa_tjrr4jDjVxMFbjGC5aQ5sK5x8ryLqLupXIejt=s680-w680-h510-rw", address: "5879 Washington Blvd unit b, Culver City, CA 90232", rating: "4.5/5" },
{name: "7 Leaves Cafe", image:"https://lh3.googleusercontent.com/proxy/7Btv23Iejwb3PMIcVvO-r-iYFyNO3oW1efDNQXzML2Rs3yvo2OpZ-kWa6C-HLfBiI3weHNUHY7N2CFPA0I-3DmDb288ka37WufZNsvkOADL0FlqGGstkn1HY_cHBTgNiVdU8FpS-3M4Uu8dvumoq8Og_8xchMw=s680-w680-h510-rw", address: "18547 S Western Ave, Torrance, CA 90504", rating: "4.5/5" },
{name: "Community Goods", image:"https://lh3.googleusercontent.com/gps-cs-s/APNQkAEGgyzvAgJNdIPszWMQKKnaZz7BXPe3dACctlF5hJ2yjBQHXInSvJUlzB8ip6e03wTg3V36R-UHl3FCwhFnb1LMGQJWQMml5rKIdsUq-f4YYYQQBTTRI9maGSeqMjNSqCn8OWSEABrYbD2n=s680-w680-h510-rw", address: "710 N Edinburgh Ave, Los Angeles, CA 90046", rating: "4/5" },
{name: "First Flight", image:"https://lh3.googleusercontent.com/gps-cs-s/APNQkAGKpZcJzswLnMXu6OjeRkZy9D9ZENIJ73jpaFvfMqcNisE43HZlVZDfLIn2fT25TZmkJjygFLsa2kcBRm0BQPSU0Yx0x_pqalRrfW0erUC25uhdOuh_7vDEMtVrP07PGljzAA0fN-WlvZw5=s680-w680-h510-rw", address: "22501 Crenshaw Blvd #200, Torrance, CA 90505", rating: "3/5" },
{name: "Lotus Coffee and Tea", image:"https://lh3.googleusercontent.com/p/AF1QipMV9P0Ly4qW4uHSYhIQcAscJo-tDqzo-ZRtI3Y=s680-w680-h510-rw", address: "20771 Avalon Blvd, Carson, CA 90746", rating: "4/5" },
{name: "Cafe Dolce", image:"https://lh3.googleusercontent.com/gps-cs-s/APNQkAGfT6ztgLTbrMALK8Q7h12x6qlQaCsEFxMPCfjFWXX8qhS03ywYqyeQZut17m8cYPlCwh3rXFbgcBlR-N7V5IaIVQtdgPqZf3LMrHO_AUiwlI1_kd6v00QVxuyik_4O83e2_nPbVx28AsA=s680-w680-h510-rw", address: "2814 Sepulveda Blvd STE G, Torrance, CA 90505", rating: "5/5" },
{name: "Chrome Coffee Studio", image:"https://lh3.googleusercontent.com/gps-cs-s/APNQkAFaeCOCR2i1JUlby1ZP84jl7d1F8leV5BuqND2MC8xD6l66DSyyVC6mM_cGRMzowl7NrqYPChI9JbGrO0b9JobBRKxwd9Q3N6pu7Jm8e4Iik2t1DblKRiJ3HqJ0ot8p4x8bHH3j_uE4gbhI=s680-w680-h510-rw", address: "2734 Sepulveda Blvd, Torrance, CA 90505", rating: "4.5/5" },
];

// This function adds cards the page to display the data in the array
function showCards() {
  const cardContainer = document.getElementById("card-container");
  cardContainer.innerHTML = "";
  const templateCard = document.querySelector(".card");

  for (let i = 0; i < cafes.length; i++) {
    let cafe = cafes[i];
    const nextCard = templateCard.cloneNode(true); // Copy the template card
    editCardContent(nextCard, cafe.name, cafe.image, cafe.address, cafe.rating); // Edit title and image
    cardContainer.appendChild(nextCard); // Add new card to the container
  }
}

function showFilteredCards(filteredCafes) {
const cardContainer = document.getElementById("card-container");
cardContainer.innerHTML = "";
  const templateCard = document.querySelector(".card");

  for (let i = 0; i < filteredCafes.length; i++) {
    let cafe = filteredCafes[i];
    const nextCard = templateCard.cloneNode(true);
    editCardContent(nextCard, cafe.name, cafe.image, cafe.address, cafe.rating);
    cardContainer.appendChild(nextCard);
  }
}



function editCardContent(card, name, newImageURL, address, rating) {
  card.style.display = "block";

  const cardHeader = card.querySelector("h2");
  cardHeader.textContent = name;

  const cardImage = card.querySelector("img");
  cardImage.src = newImageURL;
  cardImage.alt = name + " Poster";

  const listItems= card.querySelectorAll("li");
  listItems[0].textContent = address; 
  listItems[1].textContent ="Rating: " + rating; 
  // You can use console.log to help you debug!
  // View the output by right clicking on your website,
  // select "Inspect", then click on the "Console" tab
  console.log("new card:", name, "- html: ", card);
}

function searchCafes() {
  const input = document.getElementById("searchBar").value.toLowerCase();
  const filtered = cafes.filter(cafe => cafe.name.toLowerCase().includes(input));
  showFilteredCards(filtered);
}

function sortByRating() {
  cafes.sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating));
  showCards();
}



// This calls the addCards() function when the page is first loaded
document.addEventListener("DOMContentLoaded", showCards);

function quoteAlert() {
  console.log("Button Clicked!");
  alert(
    "These are some of the cafe I have tried in Los Angeles, I will continue adding more cafes to the website!",
  );
}

function removeLastCard() {
  cafes.pop(); // Remove last item in titles array
  showCards(); // Call showCards again to refresh
}
