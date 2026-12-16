(function(){
  "use strict";
  var parts = Array.isArray(window.FCRGalleryParts) ? window.FCRGalleryParts : [];
  var items = [].concat.apply([], parts);
  items.forEach(function(item){
    var slot = String(item.number).padStart(2, "0");
    var target = document.querySelector('[data-image-slot="' + slot + '"]');
    if (!target) return;
    var image = document.createElement("img");
    image.src = item.src;
    image.alt = item.alt;
    image.width = item.width;
    image.height = item.height;
    image.loading = "lazy";
    image.decoding = "async";
    target.replaceChildren(image);
  });
})();
