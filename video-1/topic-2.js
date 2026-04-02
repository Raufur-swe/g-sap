gsap.from("h1",{
    opacity:0,
    duration:1,
    y:30,
    delay:1,
    stagger:1
})
gsap.to("#box-1", {
    x: 1000,
    duration: 2,
    delay: 1,
    backgroundColor: " black",
    rotate: 360,
    borderRadius: "50%",
    repeat:-1,
    yoyo:true
})