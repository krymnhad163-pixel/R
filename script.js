//===============================
// Menu Filter
//===============================

const filterBtns = document.querySelectorAll(".filter-btn");

const menuCards = document.querySelectorAll(".menu-card");

filterBtns.forEach(btn => {

    btn.addEventListener("click", () => {

        // إزالة active من جميع الأزرار
        filterBtns.forEach(item => item.classList.remove("active"));

        // إضافة active للزر الحالي
        btn.classList.add("active");

        const filter = btn.dataset.filter;

        menuCards.forEach(card => {

            if(filter === "all"){

                card.style.display = "block";

            }else if(card.dataset.category === filter){

                card.style.display = "block";

            }else{

                card.style.display = "none";

            }

        });

    });

});



const menuToggle = document.querySelector(".menu-toggle");

const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click",()=>{

    navMenu.classList.toggle("active");

});