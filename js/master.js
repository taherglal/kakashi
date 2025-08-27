// stetting geat & settingBox //
let settingBox = document.querySelector(".settings-box");
let gear = document.querySelector(".gear");
gear.onclick = function () {
  this.classList.toggle("fa-spin");
  settingBox.classList.toggle("open");
};
let colorsLi = document.querySelectorAll(".color-list li");
let liArray = Array.from(colorsLi);

// local storage for color

let getLocalStorage = localStorage.getItem("color");

if (getLocalStorage !== null) {
  document.documentElement.style.setProperty("--main-color", getLocalStorage);
  colorsLi.forEach((element) => {
    element.classList.remove("active");
    if (element.dataset.color == getLocalStorage) {
      element.classList.add("active");
    }
  });
}

// switch color

liArray.forEach((li) => {
  li.addEventListener("click", (e) => {
    //set color on root
    document.documentElement.style.setProperty("--main-color", e.target.dataset.color);
    //set color on local storage
    localStorage.setItem("color", e.currentTarget.dataset.color);
    //هشيل الكلام ده كله و هستبدله بال function//
    /*
    colorsLi.forEach((element) => {
      element.classList.remove("active");
    });
    e.currentTarget.classList.add("active");
    */
    handleActive(e);
  });
});

// Random ackground option

let backgroundOption = true;
// variable control background Interval
let backgroundInterval;
let backgroundLocalItem = localStorage.getItem("background-option");

//check if Random background local storage not Empty
if (backgroundLocalItem !== null) {
  // remove Active class From All spans

  document.querySelectorAll(".random-backgrounds span").forEach((element) => {
    element.classList.remove("active");
  });

  if (backgroundLocalItem === "true") {
    backgroundOption = true;
    RandomizeImgs();
    document.querySelector(".random-backgrounds .yes").classList.add("active");
  } else {
    backgroundOption = false;
    document.querySelector(".random-backgrounds .no").classList.add("active");
  }
}

// switch background option

let RandomBackEl = document.querySelectorAll(".random-backgrounds span");

RandomBackEl.forEach((span) => {
  span.addEventListener("click", (e) => {
    //هشيل الكلام ده كله و هستبدله بال function//
    /*
    e.target.parentElement.querySelectorAll(".active").forEach((element) => {
      element.classList.remove("active");
    });
    e.target.classList.add("active");
    */
      handleActive(e);  
    if (e.target.dataset.background === "yes") {
      backgroundOption = true;
      RandomizeImgs();
      localStorage.setItem("background-option", true);
    } else {
      backgroundOption = false;
      clearInterval(backgroundInterval);
      localStorage.setItem("background-option", false);
    }
  });
});

// select Landing page
let landingPage = document.querySelector(".landing-page");
let imgArray = [
  "01.jpg",
  "02.jpg",
  "03.jpg",
  "04.jpg",
  "05.jpg",
  "06.jpg",
  "07.jpg",
  "08.jpg",
];

//function backgroundOption
function RandomizeImgs() {
  backgroundInterval = setInterval(() => {
    let randomNumber = Math.floor(Math.random() * imgArray.length);
    landingPage.style.backgroundImage = `url("../img/${imgArray[randomNumber]}")`;
  }, 5000);
}

let ourSkills = document.querySelector(".skills");
let skillsoffsetTop = ourSkills.offsetTop;
let skillsouterHeight = ourSkills.offsetHeight;
let windowHeight = this.innerHeight;
let windowscrollTop = this.pageYOffset;

let allSkillSpan = document.querySelectorAll(
  ".skills-box .skill-progress span"
);

window.onscroll = function () {
  if (window.scrollY >= ourSkills.offsetTop - 100) {
    allSkillSpan.forEach((skill) => {
      skill.style.width = skill.dataset.progress;
    });
  }
};

// window.onscroll = function () {
//   if (windowscrollTop > (skillsoffsetTop + skillsouterHeight - windowHeight)) {
//     allSkillSpan.forEach((span) => {
//       allSkills.style.width = span.dataset.progress;
//     });
//   }
// };

// start gallery

let ourGallery = document.querySelectorAll(".images-box img");

ourGallery.forEach((img) => {
  img.addEventListener("click", (e) => {
    let overlay = document.createElement("div");
    //add class Name
    overlay.className = "popup-overlay";

    //append to body
    document.body.appendChild(overlay);

    //create popup
    let popupBox = document.createElement("div");
    popupBox.className = "popup-box";

    let popupImage = document.createElement("img");

    if (img.alt !== null) {
      // create image Heading
      let imageHeading = document.createElement("h3");
      let imageText = document.createTextNode(img.alt);
      imageHeading.appendChild(imageText);
      popupBox.appendChild(imageHeading);
    }
    //setImage source
    popupImage.src = img.src;
    popupBox.appendChild(popupImage);
    document.body.appendChild(popupBox);

    // create the close span

    let closeButton = document.createElement("span");
    let closeText = document.createTextNode("X");
    closeButton.appendChild(closeText);
    closeButton.className = "close-button";
    popupBox.appendChild(closeButton);
  });
});

// close popup
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("close-button")) {
    e.target.parentElement.remove();

    // Remove overlay

    document.querySelector(".popup-overlay").remove();
  }
});

// select All Bullets

const allBullets = document.querySelectorAll(".nav-bullets .bullet");
/*/
allBullets.forEach((bullet) => {
  bullet.addEventListener("click", (e) => {
    document.querySelector(e.target.dataset.section).scrollIntoView({
      behavior: 'smooth',
    });
  });
});
*/
// select All links

const allLinks = document.querySelectorAll(".links a");
/*
allLinks.forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault()
    document.querySelector(e.target.dataset.section).scrollIntoView({
      behavior: 'smooth'
    })
  })
});
*/
// Function to scrollIntoView

function scrollIntoView(elements) {
  elements.forEach(element => {
  element.addEventListener("click", (e) => {
    document.querySelector(e.target.dataset.section).scrollIntoView({
      behavior: 'smooth'
    })
  })
});
}
scrollIntoView(allLinks)
scrollIntoView(allBullets)

// handle Active state

function handleActive(ev) {
  ev.target.parentElement.querySelectorAll(".active").forEach(element => {
    element.classList.remove("active")
  })
  ev.target.classList.add("active")
}

// Bullets Option
const bulletsSpan = document.querySelectorAll(".bullets-Option span");

const bulletsContainer = document.querySelector(".nav-bullets");
const LocalStorageItem = localStorage.getItem("bullets-Option");

if (LocalStorageItem !== null) {
  bulletsSpan.forEach(span => {
    span.classList.remove('active');
  })
  if (LocalStorageItem === 'block') {
    bulletsContainer.style.display = "block";
    document.querySelector(".bullets-Option .yes").classList.add('active');

  } else {
    bulletsContainer.style.display = "none";
    document.querySelector(".bullets-Option .no").classList.add('active');

  }
}

bulletsSpan.forEach(span => {
  span.addEventListener("click", (e) => {
  
    if (span.dataset.display == 'show') {
      bulletsContainer.style.display = "block";
      localStorage.setItem("bullets-Option", "block")

    } else {
      bulletsContainer.style.display = "none";
      localStorage.setItem("bullets-Option", "none")
    }
    //handle active funtion
    handleActive(e)
  });
});

// Reset Button

document.querySelector(".Reset-option").onclick = function () {
  // localStorage.clear();
  localStorage.removeItem("bullets-Option");
  localStorage.removeItem("background-option")
  localStorage.removeItem("color")
  window.location.reload()
};
// Toggle Menu

let toggleBtn = document.querySelector(".toggle-menu");
let theLinks = document.querySelector(".links");


toggleBtn.onclick = function (e) {
  e.stopPropagation()
  this.classList.toggle('menu-active');
  theLinks.classList.toggle('open');
 
};

document.addEventListener("click", (e) => {

  if (e.target !== toggleBtn && e.target !== theLinks) {
    if (theLinks.classList.contains('open')) {
      toggleBtn.classList.toggle('menu-active');
      theLinks.classList.toggle('open');
   }
 
  }
})
theLinks.onclick = function (e) {
  e.stopPropagation()
}
  