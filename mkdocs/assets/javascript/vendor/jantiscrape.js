(function ($) {
  function blank(value) {
    return typeof value !== "string" || value.trim().length === 0;
  }

  function pieces(value) {
    var i;

    if (!Array.isArray(value) || value.length === 0) {
      return null;
    }
    for (i = 0; i < value.length; i++) {
      if (blank(value[i])) {
        return null;
      }
    }
    return value;
  }

  function writeEmail(element, settings) {
    var address = "";
    var text = "";
    var mailto = settings.mailto;
    var link;

    if (settings.user && settings.user.length && settings.domain && settings.domain.length) {
      address = settings.user + "@" + settings.domain;
      if (settings.linktext && settings.linktext.length && mailto) {
        text = settings.linktext;
      } else {
        text = address;
      }
    } else {
      mailto = false;
      text = "Invalid Configuration";
    }

    if (mailto) {
      link = $("<a>");
      link.attr("href", "mailto:" + address);
      link.text(text);
      $(element).empty().append(link);
    } else {
      $(element).text(text);
    }
  }

  function writePhone(element, settings) {
    var groups = pieces(settings.groups);
    var separator = typeof settings.separator === "string" ? settings.separator : " ";
    var number;
    var text;
    var link;

    if (!groups) {
      $(element).text("Invalid Configuration");
      return;
    }

    number = groups.join(separator);
    if (settings.tel) {
      text = settings.linktext && settings.linktext.length ? settings.linktext : number;
      link = $("<a>");
      link.attr("href", "tel:" + number);
      link.text(text);
      $(element).empty().append(link);
    } else {
      $(element).text(number);
    }
  }

  function writeAddress(element, settings) {
    var lines = pieces(settings.lines);
    var doc;
    var node;
    var i;

    if (!lines) {
      $(element).text("Invalid Configuration");
      return;
    }

    doc = element.ownerDocument;
    node = $(element);
    node.empty();
    for (i = 0; i < lines.length; i++) {
      if (i > 0) {
        node.append(doc.createElement("br"));
      }
      node.append(doc.createTextNode(lines[i]));
    }
  }

  $.fn.jantiscrape = function (options) {
    var settings = $.extend({
      kind: "email",
      user: "",
      domain: "",
      mailto: true,
      linktext: "",
      groups: [],
      separator: " ",
      tel: true,
      lines: []
    }, options);

    return this.each(function () {
      if (settings.kind === "phone") {
        writePhone(this, settings);
      } else if (settings.kind === "address") {
        writeAddress(this, settings);
      } else if (settings.kind === "email") {
        writeEmail(this, settings);
      } else {
        $(this).text("Invalid Configuration");
      }
    });
  };
})(jQuery);
