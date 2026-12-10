/* FutureARCH Headless: image picker on the field screens, copy button on the Connection screen. */
(function ($) {
  $(document).on("click", ".fah-image-pick", function (e) {
    e.preventDefault();
    const box = $(this).closest(".fah-image");
    const frame = wp.media({ title: "Choose image", button: { text: "Use this image" }, library: { type: "image" }, multiple: false });
    frame.on("select", function () {
      const img = frame.state().get("selection").first().toJSON();
      box.find("input[type=hidden]").val(img.id);
      box.find("img").attr("src", (img.sizes && img.sizes.medium ? img.sizes.medium : img).url).prop("hidden", false);
      box.find(".fah-image-clear").prop("hidden", false);
    });
    frame.open();
  });

  $(document).on("click", ".fah-image-clear", function (e) {
    e.preventDefault();
    const box = $(this).closest(".fah-image");
    box.find("input[type=hidden]").val("");
    box.find("img").attr("src", "").prop("hidden", true);
    $(this).prop("hidden", true);
  });

  $(document).on("click", ".fah-copy", function () {
    const text = $($(this).data("copy")).text();
    const done = $(this).siblings(".fah-copied");
    navigator.clipboard.writeText(text).then(function () {
      done.prop("hidden", false);
      setTimeout(function () { done.prop("hidden", true); }, 2000);
    });
  });
})(jQuery);
