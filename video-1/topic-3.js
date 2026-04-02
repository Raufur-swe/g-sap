// gsap.to("#box-1",{
//     x:1200,
//     rotate:360,
//     duration:2,
//     delay:1,
//     backgroundColor:"black",
//     borderRadius: "50%",
// })
// gsap.to("#box-2",{
//     x:1200,
//     rotate:360,
//     duration:2,
//     delay:3,
//      backgroundColor:"aqua",
//      borderRadius: "50%",
// })
// gsap.to("#box-3",{
//     x:1200,
//     rotate:360,
//     duration:2,
//     delay:5,
//      backgroundColor:"pink",
//      borderRadius: "50%",
// })

let tl = gsap.timeline();
tl.to("#box-1", {
    x: 1200,
    rotate: 360,
    duration: 2,
    backgroundColor: "black",
    borderRadius: "50%",
})
tl.to("#box-2", {
    x: 1200,
    rotate: 360,
    duration: 3,
    backgroundColor: "aqua",
    borderRadius: "50%",
})
tl.to("#box-3", {
    x: 1200,
    rotate: 360,
    duration: 4,
    backgroundColor: "pink",
    borderRadius: "50%",
})