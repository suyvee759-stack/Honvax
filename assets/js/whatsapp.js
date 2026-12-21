(() => {
  const phone = "27836113703";
  const message = "Hi, I would like to know more about HONVAX's products and sourcing services.";
  const link = document.createElement("a");
  link.className = "honvax-whatsapp";
  link.href = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.setAttribute("aria-label", "Contact HONVAX on WhatsApp");
  link.innerHTML = `<svg aria-hidden="true" width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 11.8a8.5 8.5 0 0 1-12.7 7.4L3 20.5l1.3-4.7a8.5 8.5 0 1 1 16.2-4Z"/><path d="M8 7.5c-2 2 1.5 7.5 5.5 8.5 1.5.4 2.5-.7 2.8-1.8l-3-1.5-1 1c-1.6-.8-2.7-1.9-3.4-3.5l1-1L8.8 7Z"/></svg><span>WhatsApp</span>`;
  document.body.append(link);
})();
