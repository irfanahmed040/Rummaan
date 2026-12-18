// The three branches. Anything left as null shows on the page as a dashed "to add" slot.
// Without a mapUrl, the button searches Google Maps for the branch by name; paste the
// branch's own Google Maps link to send people to the exact door.
export const site = {
  branches: [
    { name: 'Dammam Askaan', img: 'branch-askaan', address: null, phone: null, hours: null, mapUrl: null },
    { name: 'Dammam Toyota', img: 'branch-toyota', address: null, phone: null, hours: null, mapUrl: 'https://www.google.com/maps/place/Rummaan+Hyderabadi+Restaurant+-+Toyota+Branch/@26.4403804,50.0645957,17z/data=!4m6!3m5!1s0x3e49fdb9e724935b:0x37ba000d4d9f15e6!8m2!3d26.4403804!4d50.0645957!16s%2Fg%2F11_0j6q05l' },
    { name: 'Ras Tanura', img: 'branch-ras-tanura', address: null, phone: null, hours: null, mapUrl: null },
  ],
  // phone: '+966 00 000 0000', hours: 'Every day, 12 to 11'
  orderUrl: null, // for later: an ordering or WhatsApp link turns the main button into "Order now"
}
