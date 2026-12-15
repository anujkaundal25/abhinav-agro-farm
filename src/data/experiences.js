// Content for the four "Ways to visit" detail pages under /farm-tour/*.
// All photos are real photos of the farm. Copy marked in the summary as
// "to confirm" (timings, group sizes) should be checked with the farm.

export const PHONE = { display: "+91 92592 70520", href: "tel:+919259270520" };
export const whatsappLink = (text) =>
  `https://wa.me/919259270520?text=${encodeURIComponent(text)}`;

export const experiences = [
  {
    slug: "farm-tourism",
    href: "/farm-tour/farm-tourism",
    number: "01",
    title: "Farm Tourism",
    menuTitle: "Farm Tourism",
    menuPreviewImage: "/orignal/7.webp",
    audience: "Families and tourists",
    tagline: "A day of tractor rides, animals, fields, and open air.",
    accent: "#e3b23c",
    headline: ["Trade the traffic", "for tractor rides."],
    intro:
      "Bring the family to a working farm at the foot of the hills. Ride a tractor trolley through the fields, feed the animals, eat village food, and let the children run on open grass all day.",
    hero: [
      { src: "/image/Open-air-farm-life.webp", alt: "A visitor riding a horse across the farm's green field", caption: "Horse rides on the lawn" },
      { src: "/orignal/1.webp", alt: "Tractors lined up in the farm's tractor shed", caption: "Our tractor fleet" },
      { src: "/gallery/12.jpeg", alt: "Ducks walking across the farmyard", caption: "Morning duck parade" },
    ],
    pass: [
      { label: "Best for", value: "Families & friends" },
      { label: "Duration", value: "Half or full day" },
      { label: "Food", value: "Village meals" },
      { label: "Where", value: "Sahaspur, Dehradun" },
    ],
    dayTitle: "How a farm day unfolds",
    day: [
      { when: "Morning", title: "Tractor trolley ride", text: "Climb aboard and ride through the fields past the dairy sheds, polyhouses, and fish pond.", src: "/orignal/1.webp", alt: "Tractors lined up in the farm's tractor shed" },
      { when: "Late morning", title: "Meet the animals", text: "Feed the cows and goats, say hello to the rabbits, ducks, and horses, and learn how each one is looked after.", src: "/gallery/19.jpeg", alt: "A goat eating from a feeding tray" },
      { when: "Midday", title: "Village lunch", text: "Simple, filling food cooked slowly on a chulha in mitti ke bartan, with fresh farm milk and curd.", src: "/image/village.webp", alt: "Food simmering in clay pots on a mud stove" },
      { when: "Afternoon", title: "Pool, swings, and horse rides", text: "Cool off in the pool, play on the lawn, or take a gentle horse ride with our team.", src: "/image/home-services-pool.webp", alt: "Children playing in the farm's swimming pool" },
      { when: "Before you leave", title: "Take the farm home", text: "Pick up A2 milk, butter, ghee, paneer, and cold-pressed mustard oil from the farm.", src: "/gallery/11.jpeg", alt: "A bottle of Sahiwals Pride fresh farm milk" },
    ],
    gallery: ["/gallery/13.jpeg", "/gallery/16.jpeg", "/gallery/8.jpeg", "/gallery/5.jpeg", "/gallery/1.jpeg", "/gallery/3.jpeg", "/gallery/18.jpeg"],
    bring: ["Comfortable shoes that can get muddy", "A hat and water bottle", "Swimwear if you plan to use the pool", "A bag for farm products"],
    know: ["Booking a day ahead helps us plan meals", "Children must be with an adult around the animals", "Groups and birthdays can be arranged", "Call or WhatsApp us for timings and prices"],
    faqs: [
      { q: "Is it suitable for young children?", a: "Yes. Children love the animals, the swings, and the tractor ride. Our team stays with every group around the animals." },
      { q: "Can we come without booking?", a: "Please call or WhatsApp before you come, so we can have the tour and the food ready for you." },
      { q: "Is food included?", a: "Village meals can be arranged with your visit. Tell us how many people are coming and any food preferences." },
    ],
    cta: "Plan a family day",
    whatsapp: "Hi! We would like to plan a family day at Abhinav Agro Farm.",
  },
  {
    slug: "educational-visits",
    href: "/farm-tour/educational-visits",
    number: "02",
    title: "Educational Visits",
    menuTitle: "Educational Visits",
    menuPreviewImage: "/orignal/4.webp",
    audience: "Schools and colleges",
    tagline: "Practical farming lessons with a participation certificate.",
    accent: "#8cc152",
    headline: ["The classroom", "has no walls today."],
    intro:
      "A full day of hands-on learning on a working farm. Students see dairy, mushroom, poultry, and vegetable farming up close, try traditional food preparation, and go home with a participation certificate.",
    hero: [
      { src: "/orignal/5.webp", alt: "Students posing together during an educational farm visit", caption: "A school and college farm visit" },
      { src: "/orignal/2.webp", alt: "The mushroom polyhouse", caption: "Mushroom polyhouse" },
      { src: "/orignal/4.webp", alt: "Students holding fresh greens in the polyhouse", caption: "Learning in the polyhouse" },
    ],
    pass: [
      { label: "For", value: "Schools & colleges" },
      { label: "Duration", value: "Full-day programme" },
      { label: "Learning", value: "Hands-on, outdoors" },
      { label: "Takeaway", value: "Certificate" },
    ],
    dayTitle: "The day's lesson plan",
    day: [
      { when: "Arrival", title: "Welcome and safety briefing", text: "Students are split into small groups, each with a farm guide, and learn the rules for moving around the animals.", src: "/orignal/5.webp", alt: "A school group gathered for a photo at the farm" },
      { when: "Lesson 1", title: "Dairy farming", text: "How Sahiwal cows are fed, cared for, and milked, and how milk is chilled and tested in the milk unit.", src: "/gallery/27.jpeg", alt: "Milk cans and steel vats in the milk processing unit" },
      { when: "Lesson 2", title: "Mushrooms and vegetables", text: "Inside the polyhouse: growing conditions, harvesting, and natural methods in the vegetable beds.", src: "/orignal/2.webp", alt: "The mushroom polyhouse" },
      { when: "Lesson 3", title: "Animal care", text: "Feeding and caring for goats, poultry, rabbits, and horses, and what each animal gives the farm.", src: "/gallery/4.jpeg", alt: "Hens feeding in the poultry unit" },
      { when: "Lesson 4", title: "Ghee Preparation", text: "Curd setting, butter churning, and chulha cooking in clay pots, then slowly preparing golden A2 cow ghee in a mitti ki handi.", src: "/gallery/11.jpeg", alt: "Clay pots on a mud stove" },
      { when: "Wrap-up", title: "Tractor tour and certificates", text: "A tractor trolley ride around the farm units, then a participation certificate for every student.", src: "/orignal/1.webp", alt: "Tractors lined up in the farm's tractor shed" },
    ],
    gallery: ["/orignal/5.webp", "/orignal/6.webp", "/gallery/18.jpeg", "/orignal/7.webp", "/gallery/16.jpeg", "/orignal/2.webp", "/gallery/19.jpeg"],
    bring: ["School ID and a packed water bottle", "Closed shoes and a cap", "A notebook for the activity sheet", "A teacher list with student numbers"],
    know: ["We plan the programme around your syllabus", "Each group gets a farm guide", "Space for buses to park on the property", "Call us for per-student pricing"],
    faqs: [
      { q: "Which age groups do you take?", a: "From primary classes to college students. We adjust the depth of each lesson to the age group." },
      { q: "Do students get a certificate?", a: "Yes, every student receives a participation certificate from Abhinav Agro Farm at the end of the day." },
      { q: "Is lunch arranged?", a: "Yes, a simple village lunch can be included. Tell us about any dietary needs when you book." },
    ],
    cta: "Plan a school visit",
    whatsapp: "Hi! We would like to plan an educational visit for our school/college at Abhinav Agro Farm.",
  },
  {
    slug: "events-weddings",
    href: "/farm-tour/events-weddings",
    number: "03",
    title: "Events & Weddings",
    menuTitle: "Events & Weddings",
    menuPreviewImage: "/orignal/3.webp",
    audience: "Celebrations and corporate events",
    tagline: "An open lawn, gazebos, and rooms for your guests.",
    accent: "#f2be3b",
    headline: ["Say yes", "under the open sky."],
    intro:
      "A wide green lawn with gazebos and garden paths, views of the hills, rooms for family, and food from the farm. We help with the setup, the menu, and the day.",
    hero: [
      { src: "/gallery/2.jpeg", alt: "The event lawn with a gazebo and white tents", caption: "The event lawn" },
      { src: "/gallery/7.jpeg", alt: "A screened gazebo with seating on the lawn", caption: "Garden gazebo" },
      { src: "/image/home-services-resort.webp", alt: "A guest room with sofas and a bed", caption: "Rooms for guests" },
    ],
    pass: [
      { label: "Occasions", value: "Weddings to team days" },
      { label: "Space", value: "Open lawn & gazebos" },
      { label: "Stay", value: "Guest rooms" },
      { label: "Food", value: "Farm-cooked menus" },
    ],
    dayTitle: "From first call to the big day",
    day: [
      { when: "Step 1", title: "Tell us your date", text: "Share the occasion, the date, and the number of guests on call, WhatsApp, or the form.", src: "/gallery/6.jpeg", alt: "The open event lawn" },
      { when: "Step 2", title: "Visit the venue", text: "Walk the lawn, the gardens, and the rooms with us, and picture where everything goes.", src: "/gallery/3.jpeg", alt: "Garden walkway lined with plants" },
      { when: "Step 3", title: "Get your package", text: "We send a package with the setup, menu, rooms, and pricing for your guest count.", src: "/gallery/7.jpeg", alt: "A gazebo with seating" },
      { when: "The day", title: "Celebrate", text: "Our team handles the space, the food, and the details, so your family can enjoy the day.", src: "/orignal/3.webp", alt: "The event lawn lit up for an evening celebration" },
    ],
    gallery: ["/gallery/6.jpeg", "/orignal/3.webp", "/gallery/3.jpeg", "/image/home-services-pool.webp", "/gallery/9.jpeg", "/gallery/25.jpeg", "/image/home-services-resort.webp"],
    occasions: ["Destination weddings", "Haldi, mehendi, and sangeet", "Engagements and ring ceremonies", "Birthdays and anniversaries", "Family reunions", "Corporate days and offsites"],
    bring: ["Your guest count and date", "Any theme or décor ideas", "Food preferences and restrictions", "How many guests need rooms"],
    know: ["Book early for wedding season dates", "Site visits are welcome by appointment", "Menus use produce from the farm", "Ask us for a package and pricing"],
    faqs: [
      { q: "How many guests can the lawn hold?", a: "It depends on the setup. Tell us your guest count and we will suggest the best layout and package." },
      { q: "Can guests stay overnight?", a: "Yes, there are rooms on the property. Ask about availability for your dates." },
      { q: "Can we bring our own decorator?", a: "Yes, we are happy to work with your decorator and planner." },
    ],
    cta: "Get Event Package & Pricing",
    whatsapp: "Hi! I would like the event package and pricing for Abhinav Agro Farm. Date: , Guests: ",
  },
  {
    slug: "village-experiences",
    href: "/farm-tour/village-experiences",
    number: "04",
    title: "Village Experiences",
    menuTitle: "Village Experiences",
    audience: "Anyone who misses the village",
    tagline: "Chulha food in clay pots and slow country days.",
    accent: "#e0956b",
    headline: ["Slow down.", "Eat from the chulha."],
    intro:
      "Live the village way for a day. Cook on a mud stove, eat from mitti ke bartan, churn butter, walk the fields, and watch the sun set over the farm.",
    hero: [
      { src: "/image/village.webp", alt: "A woman cooking traditional food on a village mud stove", caption: "Slow food on the chulha" },
      { src: "/gallery/15.jpeg", alt: "Fruit trees and fields along the farm path", caption: "Orchard walks" },
      { src: "/gallery/18.jpeg", alt: "Cows eating fodder in the dairy shed", caption: "Feeding time" },
    ],
    pass: [
      { label: "Feel", value: "Slow & simple" },
      { label: "Food", value: "Chulha cooking" },
      { label: "Do", value: "Churn, feed, walk" },
      { label: "Take home", value: "Farm-made ghee" },
    ],
    dayTitle: "A village day, start to finish",
    day: [
      { when: "Sunrise", title: "Milking time", text: "See the Sahiwal cows being fed and milked, and taste milk fresh from the farm.", src: "/gallery/17.jpeg", alt: "Cows in the dairy shed" },
      { when: "Morning", title: "Churn your own makhan", text: "Set curd, churn it by hand, and watch butter turn into golden A2 ghee.", src: "/gallery/27.jpeg", alt: "The milk processing unit" },
      { when: "Noon", title: "Cook on the chulha", text: "Help cook a village meal in clay pots over a wood fire, then eat together.", src: "/gallery/11.jpeg", alt: "Clay pots on a mud stove" },
      { when: "Afternoon", title: "Walk the fields", text: "Wander the vegetable beds and orchards, and pick what is in season.", src: "/gallery/16.jpeg", alt: "Rows of vegetables in the organic beds" },
      { when: "Sunset", title: "Evenings in the open", text: "Sit out on the lawn as the farm quietens down and the hills turn gold.", src: "/gallery/6.jpeg", alt: "The open lawn at the farm" },
    ],
    gallery: ["/gallery/12.jpeg", "/gallery/13.jpeg", "/gallery/19.jpeg", "/gallery/4.jpeg", "/orignal/1.webp", "/gallery/15.jpeg", "/gallery/28.jpeg"],
    bring: ["Clothes you don't mind getting dusty", "An appetite for home-style food", "A hat for the fields", "Time. Don't rush this one."],
    know: ["Tell us ahead if you want to cook", "Meals are simple, vegetarian village food", "Can be combined with a farm stay", "Call or WhatsApp us for prices"],
    faqs: [
      { q: "Can we actually cook ourselves?", a: "Yes. Let us know when you book and our kitchen team will cook alongside you on the chulha." },
      { q: "Can we stay the night?", a: "Yes, the village experience can be combined with a stay in our rooms. Ask about availability." },
      { q: "Is this good for elderly family members?", a: "Absolutely. Many older guests say it reminds them of their childhood in the village." },
    ],
    cta: "Book a village day",
    whatsapp: "Hi! We would like to book a village experience at Abhinav Agro Farm.",
  },
];

export const getExperience = (slug) => experiences.find((item) => item.slug === slug);
