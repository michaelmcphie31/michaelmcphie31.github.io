/* Edit offer copy here. Standard session prices stay in booking-model.js.
   These offers are arranged with Mike; this file does not alter Acuity charges or time. */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.BOWPromotions = factory();
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  const launchStartsAt = "2027-01-04T00:00:00-05:00";
  const launchEndsAt = "2027-01-28T00:00:00-05:00";
  function at(date = new Date()) {
    const instant = new Date(date).getTime();
    if (!Number.isFinite(instant)) throw new RangeError("A valid offer date is required");
    const launch = instant < Date.parse(launchEndsAt);
    const upcoming = instant < Date.parse(launchStartsAt);
    const firstOffer = launch
      ? { id: "first-massage", kicker: "Your first massage", value: "$1", unit: "per minute", title: "A Boston-area welcome.", description: "Celebrate our January 4, 2027 Saugus opening with $1-per-minute massage for first-time clients, including chair massage. Book by January 27.", details: ["Table massage: 60 minutes for $60 or 90 minutes for $90.", "Chair massage: 15 minutes for $15 or 30 minutes for $30.", "Book by January 27, 2027, 11:59 PM Eastern Time; your massage may take place later within available booking dates. Confirm eligibility with Coach before booking."], action: "Explore massage sessions", href: "index.html?service=Massage#book-call", featured: true }
      : { id: "first-massage", kicker: "Your first table massage", value: "$20", unit: "off your first table massage", title: "A welcome worth slowing down for.", description: "First-time clients receive $20 off a standard table massage. Available from January 28, 2027.", details: ["For example, a 60-minute Classic Swedish massage is $80 after this offer.", "Chair massage remains at standard rates. Confirm eligibility with Coach before booking."], action: "Explore massage sessions", href: "index.html?service=Massage#book-call", featured: true };
    return Object.freeze({
    version: "refresh-5-20270104-" + (upcoming ? "upcoming" : launch ? "launch" : "standard"),
    phase: upcoming ? "upcoming" : launch ? "launch" : "standard",
    launchStartsAt, launchEndsAt,
    timeZone: "America/New_York",
    firstClientBanner: launch ? "First massage? $1 per minute when booked by January 27, 2027. Appointments begin January 4." : "First table massage? Save $20. More ways to save inside.",
    redemption: "First-time rates, review credits, referral credits, and coaching offers are arranged with Coach before booking. Previously earned bonus time must be reserved in advance. Three-session pack prices include the 25% bundle saving. Purchase packs in Acuity’s store, then use your package code to book appointments.",
    terms: "One promotion per purchase or session. Offers cannot be combined. Previously earned rewards remain valid. Confirm eligibility and arrange your credit with Coach before booking or purchasing.",
    groups: [
      { id: "massage", label: "Massage offers", eyebrow: "More time to unwind", headline: "Recovery feels even better with a little extra.", offers: [
        firstOffer,
        { id: "review-reward", kicker: "Share your experience", value: "$15", unit: "future-session credit", title: "Honest feedback. A thank-you for your time.", description: "Leave an honest review on our website wall and receive a $15 future-session credit. Every rating is eligible.", details: ["Contact Coach to arrange your credit before booking. One promotion per session.", "New website reviews include a disclosure of this offer. Previously earned rewards remain valid."], action: "Visit the review wall", href: "index.html#testimonials" },
        { id: "massage-bundle", kicker: "Make recovery a routine", value: "25%", unit: "off your bundle", title: "Three or more. More value for you.", description: "Purchase a bundle of 3 or more massages and receive 25% off the bundle purchase.", details: ["Choose a ready-made pack, or build your own bundle of three massage and Pretzeling sessions and request your checkout link from Coach."], action: "Explore three-session packs", href: "promotions.html#massage-bundles" },
        { id: "massage-referrals", kicker: "Bring someone into the circle", value: "$25", unit: "future-session credit", title: "Good care is worth sharing.", description: "Refer a new massage client and receive a $25 future-session credit after their first paid, completed session.", details: ["Each qualifying referred client earns a credit. Redeem one credit per session; offers cannot be combined.", "Contact Coach to confirm your referral and arrange redemption before booking. Previously earned rewards remain valid."], action: "Ask about referral credits", subject: "Massage referral credit inquiry" }
      ] },
      { id: "coaching", label: "Coaching offers", eyebrow: "Invest in your long game", headline: "Build better habits. Enjoy more support.", offers: [
        { id: "friends-family", kicker: "Friends & family", value: "50%", unit: "off coaching", title: "A little closer. A little more support.", description: "The Friends & Family Discount gives eligible friends and family 50% off 1:1 coaching.", details: ["Confirm eligibility and your coaching plan with Mike."], action: "Discuss coaching", href: "index.html?service=1%3A1%20Coaching#book-call", featured: true },
        { id: "coaching-referrals", kicker: "Grow your wellness circle", value: "1 · 3 · 6", unit: "free coaching months", title: "Share the support that moves you forward.", description: "Refer clients for 1:1 coaching and receive free coaching months.", details: ["First referred client: 1 month free.", "Second referred client: 3 months free.", "Third referred client: 6 months free.", "A referred client qualifies when they are under a coaching contract; payment is not required to qualify. Confirm your reward with Mike before booking."], action: "Ask about coaching referrals", subject: "Coaching referral reward inquiry" },
        { id: "coaching-paid-full", kicker: "Paid in full", value: "20–30%", unit: "off your package", title: "Commit to your goals. Keep more value.", description: "Pay in full for a longer coaching package and save on the total package price.", details: ["6 months paid in full: 20% off.", "9 months paid in full: 25% off.", "12 months paid in full: 30% off.", "Discuss your personalized package and total with Mike."], action: "Plan your coaching", href: "index.html?service=1%3A1%20Coaching#book-call" }
      ] }
    ]
  });
  }
  return Object.freeze({ ...at(), at });
});
