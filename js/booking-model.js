(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.BodyOfWorksBooking = factory();
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  // Public scheduling identifiers, never API keys or access to the owner's calendar.
  const ownerId = "40726953";
  const timeZone = "America/New_York";
  const policy = Object.freeze({"minimumNoticeHours": 48, "maximumAdvanceDays": 60, "cancellationNoticeHours": 24, "lateCancellationFeePercent": 25, "rescheduleNoticeHours": 8, "onlineChangeCutoffHours": 8});
  // Display configuration only. Apply the matching schedule in Acuity before release.
  // Effective January 4, 2027. Native availability is managed separately in Acuity.
  const availability = Object.freeze({
    timeZone,
    effectiveFrom: "2027-01-04",
    summary: "From January 4, 2027: Monday–Wednesday, 5–9 PM; Saturday, 9 AM–5 PM; Sunday, noon–5 PM Eastern Time. No appointments Thursday or Friday. Book 48 hours to 60 days ahead.",
    weekly: Object.freeze([
      Object.freeze({ day: "Monday", opens: "17:00", closes: "21:00" }),
      Object.freeze({ day: "Tuesday", opens: "17:00", closes: "21:00" }),
      Object.freeze({ day: "Wednesday", opens: "17:00", closes: "21:00" }),
      Object.freeze({ day: "Thursday", opens: null, closes: null }),
      Object.freeze({ day: "Friday", opens: null, closes: null }),
      Object.freeze({ day: "Saturday", opens: "09:00", closes: "17:00" }),
      Object.freeze({ day: "Sunday", opens: "12:00", closes: "17:00" }),
    ]),
  });
  const policyText = "Please cancel at least 24 hours before your scheduled appointment. Cancellations with less than 24 hours' notice are subject to a fee equal to 25% of the scheduled session price. Rescheduling is permitted until 8 hours before the scheduled start time. To cancel with less than 8 hours' notice, please reply to your booking confirmation email.";
  // Owner-approved native rules and mandatory Stripe card-entry step were verified.
  // Actual card saving and later charges still require separately authorized tests.
  const payments = Object.freeze({
    processor: "Stripe", mode: "card_on_file", active: true,
    notice: "A valid card is required to reserve paid appointments. Your card is securely saved through Stripe; no session payment or deposit is collected when you book. A temporary authorization may appear while your card is verified. Payment for completed sessions is collected after your appointment. Our cancellation policy applies.",
  });
  const option = (id, name, duration, price, appointmentTypeId) => Object.freeze({
    id, name, duration, price, appointmentTypeId,
    label: name + " — " + duration + " min" + (price === 0 ? " (Free)" : " ($" + price + ")"),
    bookingUrl: "https://app.acuityscheduling.com/schedule.php?owner=" + ownerId + "&appointmentType=" + appointmentTypeId,
  });
  const catalog = Object.freeze({
    "1:1 Coaching": Object.freeze({ options: Object.freeze([
      option("coaching-call", "Free Coaching Call", 30, 0, "99859371"),
    ]) }),
    "In-Person Training": Object.freeze({ pricePerIncrement: 50, incrementMinutes: 30, bufferAfterMinutes: 30, options: Object.freeze([
      option("training-30", "In-Person Training", 30, 50, "99881693"),
      option("training-60", "In-Person Training", 60, 100, "99881704"),
      option("training-90", "In-Person Training", 90, 150, "99881708"),
      option("training-120", "In-Person Training", 120, 200, "99881713"),
    ]) }),
    Pretzeling: Object.freeze({ options: Object.freeze([
      option("pretzeling-15", "Pretzeling", 15, 30, "99859393"),
      option("pretzeling-30", "Pretzeling", 30, 60, "99859421"),
      option("pretzeling-45", "Pretzeling", 45, 90, "99950537"),
      option("pretzeling-60", "Pretzeling", 60, 120, "99950556"),
    ]) }),
    Massage: Object.freeze({ options: Object.freeze([
      option("swedish-60", "Classic Swedish", 60, 100, "99859464"),
      option("swedish-90", "Classic Swedish", 90, 160, "99859480"),
      option("therapeutic-60", "Therapeutic", 60, 120, "99859482"),
      option("therapeutic-90", "Therapeutic", 90, 175, "99859494"),
      option("sports-60", "Sports", 60, 130, "99859495"),
      option("sports-90", "Sports", 90, 190, "99859496"),
    ]) }),
    "Chair Massage": Object.freeze({ options: Object.freeze([
      option("chair-15", "Chair Massage", 15, 30, "99880555"),
      option("chair-30", "Chair Massage", 30, 60, "99880565"),
    ]) }),
  });
  const getService = (service) => Object.prototype.hasOwnProperty.call(catalog, service) ? catalog[service] : null;
  const getOption = (service, optionId) =>
    getService(service)?.options.find((item) => item.id === optionId) || null;

  // Acuity owns dates, live availability, busy-time checks, and confirmation.
  // Never generate alternative slots or a Google Calendar TEMPLATE in this page.
  return Object.freeze({ ownerId, timeZone, availability, catalog, getService, getOption, policy, policyText, payments });
});
