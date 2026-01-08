//call method
const movinfo = {
  movdetails: function (rating, review) {
    return this.hero + " " + this.villan + " " + rating + " " + review;
  },
};
const bahubali = {
  hero: "parabhas",
  villan: "rana",
};
//console.log(movinfo.movdetails.call(bahubali, 4.5, "Excellent Movie"));
//by using apply method
//console.log(movinfo.movdetails.apply(bahubali, [4.5, "Good movie"]));
//bind method
const movResult = movinfo.movdetails.bind(bahubali, 4.5, "Excellent");
console.log(movResult());
