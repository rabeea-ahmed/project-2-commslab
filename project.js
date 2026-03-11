const characters = ["ruxuan","geetika","rabeea","vy"];

//for each character
characters.forEach(id => {
    const el = document.getElementById(id);

    const clickHandler = () => {
        //remove character
        el.src = "";

        // load pop.gif after a delay
        setTimeout(() => {
            el.src = "pop.gif?" + new Date().getTime();
            el.classList.add("pop");
        }, 50);

        // remove this listener so it can't be clicked again
        el.removeEventListener("click", clickHandler);
    }

    el.addEventListener("click", clickHandler);

})