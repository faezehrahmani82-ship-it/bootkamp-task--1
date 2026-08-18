const toggler= document.querySelector(".nav__toggler");
const navbar= document.querySelector(".nav");
toggler.addEventListener("click", (e) => {
    navbar.classList.toggle("nav__expanded");
});

const tabs=document.querySelectorAll(".tab");
const tabcontents = document.querySelectorAll(".tab-content");
tabs.forEach((tab) => {
    tab.addEventListener("click", (e) => {
        const targeTabContent = document.querySelector(`#${tab.dataset.tabTarget}`);

        tabs.forEach((tab) => tab.classList.remove("active"));
        tabcontents.forEach((tabcontent) => tabcontent.classList.remove("active") );

        tab.classList.add("active");
        targeTabContent.classList.add("active");
    });
 });


const accordionHeaders = document.querySelectorAll(".accordion__header");
const accordion = document.querySelector(".accordion");
accordionHeaders.forEach((item) => {
  item.addEventListener("click", (e) => {
    console.log(e.target.parentElement);
    e.target.parentElement.classList.toggle("accordion__expanded");
  });
});

