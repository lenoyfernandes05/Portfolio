const button = document.getElementById("theme-toggle");

if(localStorage.getItem("theme")==="dark"){
    document.body.classList.add("dark");
}

button.addEventListener("click",()=>{
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    localStorage.setItem("theme",isDark?"dark":"light");
});

const sections = document.querySelectorAll("section");

sections.forEach((section)=>section.classList.add("reveal"));

const observer = new IntersectionObserver(
    (entries)=>{
        entries.forEach((entry)=>{
             if(entry.isIntersecting){
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    },
    {threshold:0.15}
);

sections.forEach((section)=>observer.observe(section));