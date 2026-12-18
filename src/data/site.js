// The three branches. Anything left as null shows on the page as a dashed "to add" slot.
// Without a mapUrl, the button searches Google Maps for the branch by name; paste the
// branch's own Google Maps link to send people to the exact door.
export const site = {
  branches: [
    { name: 'Dammam Askaan', img: 'handi', address: null, phone: null, hours: null, mapUrl: null },
    { name: 'Dammam Toyota', img: 'plate-mutton', address: null, phone: null, hours: null, mapUrl: null },
    { name: 'Ras Tanura', img: 'haleem-bowl', address: null, phone: null, hours: null, mapUrl: null },
  ],
  // phone: '+966 00 000 0000', hours: 'Every day, 12 to 11'
  orderUrl: null, // for later: an ordering or WhatsApp link turns the main button into "Order now"
}
