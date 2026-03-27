// ...............cart-slider .................  
const cartOverlay = document.getElementById("cartOverlay");
const openCartBtn = document.getElementById("open-cart");
const closeCartBtn = document.querySelector(".cart-close");

if (openCartBtn && cartOverlay) {
    openCartBtn.addEventListener("click", () => {
        cartOverlay.classList.add("active");
        document.body.classList.add("cart-open");
    });
}

if (closeCartBtn && cartOverlay) {
    closeCartBtn.addEventListener("click", () => {
        cartOverlay.classList.remove("active");
        document.body.classList.remove("cart-open");
    });
}

if (cartOverlay) {
    cartOverlay.addEventListener("click", (e) => {
        if (e.target === cartOverlay) {
            cartOverlay.classList.remove("active");
            document.body.classList.remove("cart-open");
        }
    });
}




// ...........  menu-slider  under top-bottom slider........... 
document.querySelectorAll(".toggle").forEach(toggle => {

    toggle.addEventListener("click", () => {

        const submenu = toggle.nextElementSibling;
        const icon = toggle.querySelector("span");

        // sabhi menu close karo
        document.querySelectorAll(".menu-list").forEach(menu => {
            if (menu !== submenu) {
                menu.classList.remove("active");
                menu.previousElementSibling.querySelector("span").textContent = "+";
            }
        });

        // current menu toggle karo
        submenu.classList.toggle("active");

        icon.textContent =
            submenu.classList.contains("active") ? "-" : "+";

    });

});




// ...menu-slider... 
const menuBtn = document.querySelector(".menu-btn");
const menuSlider = document.querySelector(".menu-slider");
const menuBox = document.querySelector(".menu-slider-box");
const hamburger = document.querySelector(".hamburger");

if (menuBtn && menuSlider && hamburger) {
    menuBtn.addEventListener("click", () => {
        menuSlider.classList.toggle("active");
        hamburger.classList.toggle("active");
    });
}

document.addEventListener("click", (e) => {
    if (menuSlider && menuBox && menuBtn) {
        if (
            menuSlider.classList.contains("active") &&
            !menuBox.contains(e.target) &&
            !menuBtn.contains(e.target)
        ) {
            menuSlider.classList.remove("active");
            hamburger.classList.remove("active");
        }
    }
});



// .............. search-menuSlider...............   
const searchBox = document.querySelector(".search-box");
const searchSlider = document.querySelector(".search-slider");
const searchTopHeader = document.querySelector(".search-top-header");



if (searchBox && searchSlider && searchTopHeader) {
    searchBox.addEventListener("click", () => {
        searchSlider.classList.add("active");
        searchTopHeader.classList.add("active");
    });

    searchSlider.addEventListener("click", (e) => {
        if (e.target === searchSlider) {
            searchSlider.classList.remove("active");
            searchTopHeader.classList.remove("active");
        }
    });
}




// ...............collection-info ...................   
document.addEventListener("DOMContentLoaded", function () {

    const addBtns = document.querySelectorAll(".add-btn");
    const collectionInfo = document.querySelector(".collection-info");

    const sizeButtons = document.querySelectorAll(".sizes-btn button");
    const chestValue = document.getElementById("chestValue");
    const lengthValue = document.getElementById("lengthValue");

    const sizeGuideBtn = document.querySelector(".product-size-header-right");
    const sizeChart = document.getElementById("sizeChart");
    const closeBtn = document.querySelector(".size-chart-close");

    const overlay = document.getElementById("overlayBg");


    // COLLECTION INFO TOGGLE
    addBtns.forEach(function (btn) {
        btn.addEventListener("click", function (e) {

            e.stopPropagation();

            if (collectionInfo.classList.contains("active")) {
                collectionInfo.classList.remove("active");
                overlay.classList.remove("active");
            } else {
                collectionInfo.classList.add("active");
                overlay.classList.add("active");
            }

        });
    });

    // PREVENT CLOSE INSIDE
    collectionInfo.addEventListener("click", function (e) {
        e.stopPropagation();
    });


    // SIZE BUTTONS
    sizeButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            sizeButtons.forEach(btn => btn.classList.remove("active"));
            this.classList.add("active");

            const chest = this.dataset.chest;
            const length = this.dataset.length;

            chestValue.textContent = chest;
            lengthValue.textContent = length;

        });

    });


    // OPEN SIZE CHART
    if (sizeGuideBtn && sizeChart && overlay) {
        sizeGuideBtn.addEventListener("click", function (e) {
            e.stopPropagation();
            sizeChart.classList.add("active");
            overlay.classList.add("active");
        });
    }


    // CLOSE SIZE CHART BUTTON
    if (closeBtn && sizeChart && overlay) {
        closeBtn.addEventListener("click", function () {
            sizeChart.classList.remove("active");
            if (collectionInfo && !collectionInfo.classList.contains("active")) {
                overlay.classList.remove("active");
            }
        });
    }


    // PREVENT CLOSE WHEN CLICK INSIDE SIZE CHART
    sizeChart.addEventListener("click", function (e) {
        e.stopPropagation();
    });


    // OVERLAY CLICK CLOSE
    overlay.addEventListener("click", function () {

        collectionInfo.classList.remove("active");
        sizeChart.classList.remove("active");
        overlay.classList.remove("active");

    });

});


// ... ... ... ... ... ... video-page... ... ... ... ... ... ... ... ... .. 

document.addEventListener("DOMContentLoaded", function () {

    const videoSection = document.querySelector(".video-section");
    const videoPage = document.querySelector(".video-page");
    const videoContainer = document.querySelector(".video-container");
    const closeBtn = document.querySelector(".video-close");


    if (videoSection && videoPage) {
        videoSection.addEventListener("click", function () {
            videoPage.classList.add("active");
        });
    }


    if (videoContainer) {
        videoContainer.addEventListener("click", function (e) {
            e.stopPropagation();
        });
    }


    if (videoPage) {
        videoPage.addEventListener("click", function () {
            videoPage.classList.remove("active");
        });
    }


    if (closeBtn && videoPage) {
        closeBtn.addEventListener("click", function () {
            videoPage.classList.remove("active");
        });
    }

});



// ---------------------- pruduct-info page ---------------------- 
document.addEventListener("DOMContentLoaded", function () {

    const buttons = document.querySelectorAll(".product-right-top-size-btn button");
    const chest = document.getElementById("chestValue");
    const length = document.getElementById("lengthValue");

    if (chest && length) {
        buttons.forEach(function (btn) {
            btn.addEventListener("click", function () {
                // remove active class
                buttons.forEach(function (b) {
                    b.classList.remove("active");
                });

                // add active class
                this.classList.add("active");

                // get values
                const chestSize = this.getAttribute("data-chest");
                const lengthSize = this.getAttribute("data-length");

                // update text
                chest.textContent = chestSize;
                length.textContent = lengthSize;
            });
        });
    }

});


document.querySelectorAll(".collection-img").forEach(function (img) {

    img.addEventListener("click", function () {
        window.location.href = "page2.html";
    });

});




// ......................Exchange / refund/ order support pop up ....................


const popup = document.querySelector(".customer-popup");
const popupBox = document.querySelector(".customer-box");

const liItems = document.querySelectorAll(".product-right-bottom-right-box li");

const buttons = document.querySelectorAll(".customer-box-btn button");

const wash = document.querySelector(".wash-care-info");
const exchange = document.querySelector(".Exchange-info");
const support = document.querySelector(".Support-info");

const sections = [wash, exchange, support];

//  OPEN POPUP FROM LI
liItems.forEach((li, index) => {

    li.addEventListener("click", () => {

        popup.style.display = "block";

        // remove active buttons
        buttons.forEach(b => b.classList.remove("active"));

        // hide all sections
        sections.forEach(sec => sec.style.display = "none");

        // activate correct tab
        buttons[index].classList.add("active");
        sections[index].style.display = "block";

    });

});

// SWITCH TABS INSIDE POPUp

buttons.forEach((btn, index) => {

    btn.addEventListener("click", () => {

        buttons.forEach(b => b.classList.remove("active"));
        sections.forEach(sec => sec.style.display = "none");

        btn.classList.add("active");
        sections[index].style.display = "block";

    });

});

//  CLOSE POPUP WHEN CLICK OUTSIDE 
document.addEventListener("click", (e) => {

    if (popup.style.display === "block") {

        if (!popupBox.contains(e.target) && !e.target.closest(".product-right-bottom-right-box")) {
            popup.style.display = "none";
        }

    }

});





// .......................size guide  click open size chart ...........................


const sizeGuideBtns = document.querySelectorAll(".product-right-top-size-header-right p");
const charts = document.querySelectorAll(".size-chart");
const closeBtns = document.querySelectorAll(".size-chart-close");



sizeGuideBtns.forEach((btn, index) => {

    btn.addEventListener("click", function (e) {

        e.stopPropagation();
        charts[index].classList.add("active");

    });

});



closeBtns.forEach((btn, index) => {

    btn.addEventListener("click", function () {

        charts[index].classList.remove("active");

    });

});


document.addEventListener("click", function (e) {

    charts.forEach(chart => {

        const box = chart.querySelector(".size-chart-box");

        if (chart.classList.contains("active")) {
            if (!box.contains(e.target)) {
                chart.classList.remove("active");
            }
        }

    });

});






// ................................. fliter-sort-size-box open 
const filterBtn = document.querySelector(".filter-btn");
const filterBox = document.querySelector(".filter-sort-size-box");
const closeBtn = document.querySelector(".svg-wrapper");
const overlay = document.querySelector(".overlay-bg-2");


// open filter
if (filterBtn && filterBox && overlay) {
    filterBtn.addEventListener("click", (e) => {
        e.stopPropagation();

        filterBox.classList.add("active");
        overlay.classList.add("active");
    });
}


// close icon
if (closeBtn && filterBox && overlay) {
    closeBtn.addEventListener("click", () => {
        filterBox.classList.remove("active");
        overlay.classList.remove("active");
    });
}


// overlay click close
if (overlay && filterBox) {
    overlay.addEventListener("click", () => {
        filterBox.classList.remove("active");
        overlay.classList.remove("active");
    });
}


// filter button select (SIZE / AVAILABILITY)
document.querySelectorAll(".filter-buttons").forEach(group => {

    const buttons = group.querySelectorAll("button");

    buttons.forEach(btn => {

        btn.addEventListener("click", () => {

            // remove active from all buttons
            buttons.forEach(b => b.classList.remove("active"));

            // add active to clicked button
            btn.classList.add("active");

        });

    });

});




//..................... last section responsive css ....................................

document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".left-footer-subbox h3").forEach((heading) => {
        heading.addEventListener("click", () => {
            const parent = heading.parentElement;
            const allItems = document.querySelectorAll(".left-footer-subbox");

            allItems.forEach(item => {
                if (item !== parent) {
                    item.classList.remove("active");
                    item.querySelectorAll("p").forEach(p => p.style.display = "none");
                }
            });

            parent.classList.toggle("active");
            const paras = parent.querySelectorAll("p");
            const isActive = parent.classList.contains("active");

            paras.forEach(p => {
                p.style.display = isActive ? "block" : "none";
            });
        });
    });
});