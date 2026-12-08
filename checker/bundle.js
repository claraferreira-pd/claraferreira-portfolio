/* @ds-bundle: {"format":4,"namespace":"Aurora","components":[{"name":"Button"},{"name":"Alert"},{"name":"PageHeader"},{"name":"SectionFooter"},{"name":"LoadingIndicator"},{"name":"Modal"},{"name":"ModalActions"},{"name":"MetricItem"},{"name":"Breadcrumbs"},{"name":"Avatar"},{"name":"AvatarGroup"},{"name":"Badge"},{"name":"Checkbox"},{"name":"Radio"},{"name":"ContentDivider"},{"name":"Pagination"},{"name":"PaginationDots"},{"name":"Input"},{"name":"Textarea"},{"name":"Select"},{"name":"ProgressBar"},{"name":"Slider"},{"name":"Tabs"},{"name":"Toggle"},{"name":"Tooltip"},{"name":"SidebarMenu"},{"name":"TopbarNavigation"},{"name":"Search"},{"name":"SearchTrigger"},{"name":"AccountMenu"},{"name":"NotificationsPanel"},{"name":"DatePicker"},{"name":"FileUpload"},{"name":"FileUploadItem"},{"name":"Illustration"},{"name":"EmptyState"},{"name":"Table"},{"name":"TableLead"},{"name":"RatingIcon"},{"name":"StarRating"},{"name":"Message"},{"name":"ActivityLog"},{"name":"MessageInput"},{"name":"ChatThread"},{"name":"FileTypeIcon"},{"name":"DivSlider"},{"name":"RequestStatusBadge"},{"name":"ComplexityBadge"},{"name":"AccountBadge"}]} */
(function () {
  var React = window.React;
  var h = React.createElement;

  var HIERARCHIES = ["primary", "secondary", "secondary-color", "tertiary", "tertiary-color", "link", "link-color"];
  var SIZES = ["sm", "md", "lg", "xl", "2xl"];

  function cx() {
    var out = [];
    for (var i = 0; i < arguments.length; i++) if (arguments[i]) out.push(arguments[i]);
    return out.join(" ");
  }

  var Button = React.forwardRef(function Button(props, ref) {
    var hierarchy = HIERARCHIES.indexOf(props.hierarchy) >= 0 ? props.hierarchy : "primary";
    var size = SIZES.indexOf(props.size) >= 0 ? props.size : "md";
    var iconLeading = props.iconLeading;
    var iconTrailing = props.iconTrailing;
    var iconOnly = props.iconOnly;
    var rest = {};
    for (var k in props) {
      if (["hierarchy", "size", "iconLeading", "iconTrailing", "iconOnly", "destructive", "className", "children", "type"].indexOf(k) < 0) rest[k] = props[k];
    }
    var isIconOnly = iconOnly !== undefined && iconOnly !== null && iconOnly !== false;
    var className = cx(
      "aurora-btn",
      "aurora-btn--" + hierarchy,
      "aurora-btn--" + size,
      isIconOnly && "aurora-btn--icon-only",
      !isIconOnly && iconLeading && "aurora-btn--lead",
      !isIconOnly && iconTrailing && "aurora-btn--trail",
      props.destructive && ["primary", "secondary", "tertiary", "link"].indexOf(hierarchy) >= 0 && "aurora-btn--destructive",
      props.className
    );
    var children = [];
    if (isIconOnly) {
      children.push(h("span", { key: "i", className: "aurora-btn__icon", "aria-hidden": true }, iconOnly === true ? iconLeading : iconOnly));
    } else {
      if (iconLeading) children.push(h("span", { key: "l", className: "aurora-btn__icon", "aria-hidden": true }, iconLeading));
      children.push(h("span", { key: "t", className: "aurora-btn__label" }, props.children));
      if (iconTrailing) children.push(h("span", { key: "r", className: "aurora-btn__icon", "aria-hidden": true }, iconTrailing));
    }
    return h("button", Object.assign({ ref: ref, type: props.type || "button", className: className }, rest), children);
  });
  Button.displayName = "Button";


  /* Aurora icons used inside components (24px grid, 2px stroke, currentColor) */
  var ICONS = {
    "chevron-left": "M15 18L9 12L15 6",
    "arrow-left": "M19 12L5 12M12 5L5 12L12 19",
    "x-close": "M18 6L12 12M12 12L6 18M12 12L6 6M12 12L18 18",
    "info-circle": "M12 16L12 12M12 8L12.01 8M22 12C22 17.52 17.523 22 12 22C6.477 22 2 17.52 2 12C2 6.48 6.477 2 12 2C17.523 2 22 6.48 22 12Z",
    "alert-circle": "M12 8L12 12M12 16L12.01 16M22 12C22 17.523 17.5228 22 12 22C6.4772 22 2 17.523 2 12C2 6.477 6.4772 2 12 2C17.5228 2 22 6.477 22 12Z",
    "chevron-right": "M9 18L15 12L9 6",
    "user-01": "M20 21C20 19.6044 20 18.9067 19.8278 18.3389C19.44 17.0605 18.4395 16.06 17.1611 15.6722C16.5933 15.5 15.8956 15.5 14.5 15.5H9.5C8.10444 15.5 7.40665 15.5 6.83886 15.6722C5.56045 16.06 4.56004 17.0605 4.17224 18.3389C4 18.9067 4 19.6044 4 21M16.5 7.5C16.5 9.98528 14.4853 12 12 12C9.51472 12 7.5 9.98528 7.5 7.5C7.5 5.01472 9.51472 3 12 3C14.4853 3 16.5 5.01472 16.5 7.5Z",
    "plus": "M12 5V19M5 12H19",
    "chevron-down": "M6 9L12 15L18 9",
    "help-circle": "M 9.09,9 C 9.325,8.33 9.789,7.77 10.4,7.41 C 11.011,7.05 11.729,6.92 12.427,7.04 C 13.125,7.16 13.759,7.52 14.215,8.06 C 14.671,8.61 14.921,9.29 14.92,10 C 14.92,12 11.92,13 11.92,13 M 12,17 L 12.01,17 M 22,12 C 22,17.52 17.523,22 12,22 C 6.477,22 2,17.52 2,12 C 2,6.48 6.477,2 12,2 C 17.523,2 22,6.48 22,12 Z",
    "check": "M 20,6 L 9,17 L 4,12",
    "search-lg": "M 21,21 L 17.5,17.5 M 20,11.5 C 20,16.19 16.194,20 11.5,20 C 6.806,20 3,16.19 3,11.5 C 3,6.81 6.806,3 11.5,3 C 16.194,3 20,6.81 20,11.5 Z",
    "copy-01": "M 5,15 C 4.0681,15 3.6022,15 3.2346,14.85 C 2.7446,14.64 2.3552,14.26 2.1522,13.77 C 2,13.4 2,12.93 2,12 L 2,5.2 C 2,4.08 2,3.52 2.218,3.09 C 2.4097,2.72 2.7157,2.41 3.092,2.22 C 3.5198,2 4.0799,2 5.2,2 L 12,2 C 12.9319,2 13.3978,2 13.7654,2.15 C 14.2554,2.36 14.6448,2.74 14.8478,3.23 C 15,3.6 15,4.07 15,5 M 12.2,22 L 18.8,22 C 19.9201,22 20.4802,22 20.908,21.78 C 21.2843,21.59 21.5903,21.28 21.782,20.91 C 22,20.48 22,19.92 22,18.8 L 22,12.2 C 22,11.08 22,10.52 21.782,10.09 C 21.5903,9.72 21.2843,9.41 20.908,9.22 C 20.4802,9 19.9201,9 18.8,9 L 12.2,9 C 11.0799,9 10.5198,9 10.092,9.22 C 9.7157,9.41 9.4097,9.72 9.218,10.09 C 9,10.52 9,11.08 9,12.2 L 9,18.8 C 9,19.92 9,20.48 9.218,20.91 C 9.4097,21.28 9.7157,21.59 10.092,21.78 C 10.5198,22 11.0799,22 12.2,22 Z",
    "bold-01": "M 6,12 L 14,12 C 16.2091,12 18,10.209 18,8 C 18,5.791 16.2091,4 14,4 L 6,4 L 6,12 Z M 6,12 L 15,12 C 17.2091,12 19,13.791 19,16 C 19,18.209 17.2091,20 15,20 L 6,20 L 6,12 Z",
    "italic-01": "M 19,4 L 15,4 M 15,4 L 10,4 M 15,4 L 9,20 M 14,20 L 9,20 M 9,20 L 5,20",
    "underline-01": "M 18,4 L 18,11 C 18,14.31 15.314,17 12,17 C 8.686,17 6,14.31 6,11 L 6,4 M 4,21 L 20,21",
    "strikethrough-01": "M 6,16 C 6,18.209 7.791,20 10,20 L 14,20 C 16.209,20 18,18.209 18,16 C 18,13.791 16.209,12 14,12 M 14,12 L 3,12 M 14,12 L 21,12 M 18,8 C 18,5.791 16.209,4 14,4 L 10,4 C 7.791,4 6,5.791 6,8",
    "link-01": "M 12.708,18.36 L 11.293,19.78 C 9.341,21.73 6.175,21.73 4.222,19.78 C 2.27,17.83 2.27,14.66 4.222,12.71 L 5.636,11.29 M 18.364,12.71 L 19.779,11.29 C 21.731,9.34 21.731,6.17 19.779,4.22 C 17.826,2.27 14.66,2.27 12.708,4.22 L 11.293,5.64 M 8.5,15.5 L 15.5,8.5",
    "dotpoints-01": "M 21,12 L 9,12 M 21,6 L 9,6 M 21,18 L 9,18 M 5,12 C 5,12.552 4.552,13 4,13 C 3.448,13 3,12.552 3,12 C 3,11.448 3.448,11 4,11 C 4.552,11 5,11.448 5,12 Z M 5,6 C 5,6.552 4.552,7 4,7 C 3.448,7 3,6.552 3,6 C 3,5.448 3.448,5 4,5 C 4.552,5 5,5.448 5,6 Z M 5,18 C 5,18.552 4.552,19 4,19 C 3.448,19 3,18.552 3,18 C 3,17.448 3.448,17 4,17 C 4.552,17 5,17.448 5,18 Z",
    "face-smile": "M 8,14 C 8,14 9.5,16 12,16 C 14.5,16 16,14 16,14 M 15,9 L 15.01,9 M 9,9 L 9.01,9 M 22,12 C 22,17.523 17.5228,22 12,22 C 6.4772,22 2,17.523 2,12 C 2,6.477 6.4772,2 12,2 C 17.5228,2 22,6.477 22,12 Z M 15.5,9 C 15.5,9.276 15.2761,9.5 15,9.5 C 14.7239,9.5 14.5,9.276 14.5,9 C 14.5,8.724 14.7239,8.5 15,8.5 C 15.2761,8.5 15.5,8.724 15.5,9 Z M 9.5,9 C 9.5,9.276 9.2761,9.5 9,9.5 C 8.7239,9.5 8.5,9.276 8.5,9 C 8.5,8.724 8.7239,8.5 9,8.5 C 9.2761,8.5 9.5,8.724 9.5,9 Z",
    "arrow-right": "M5 12H19M19 12L12 5M19 12L12 19",
    "arrow-up": "M12 19V5M12 5L5 12M12 5L19 12",
    "check-circle": "M7.5 12L10.5 15L16.5 9M22 12C22 17.52 17.5228 22 12 22C6.4772 22 2 17.52 2 12C2 6.48 6.4772 2 12 2C17.5228 2 22 6.48 22 12Z"
  };
  var ICON_PARTS = {
    "number-points": [["M 21,12 L 9,12 M 21,6 L 9,6 M 21,18 L 9,18", 0], ["M 4.8,17 L 3.2,17 C 3.09,17 3,16.91 3,16.8 L 3,16.2 C 3,16.09 3.09,16 3.2,16 L 5.8,16 C 5.91,16 6,16.09 6,16.2 L 6,19.8 C 6,19.91 5.91,20 5.8,20 L 3.2,20 C 3.09,20 3,19.91 3,19.8 L 3,19.2 C 3,19.09 3.09,19 3.2,19 L 4.8,19 C 4.91,19 5,18.91 5,18.8 L 5,18.7 C 5,18.59 4.91,18.5 4.8,18.5 L 4.2,18.5 C 4.09,18.5 4,18.41 4,18.3 L 4,17.7 C 4,17.59 4.09,17.5 4.2,17.5 L 4.8,17.5 C 4.91,17.5 5,17.41 5,17.3 L 5,17.2 C 5,17.09 4.91,17 4.8,17 Z", 1], ["M 4.8,8 L 4.2,8 C 4.09,8 4,7.91 4,7.8 L 4,5.2 C 4,5.09 3.91,5 3.8,5 L 3.2,5 C 3.09,5 3,4.91 3,4.8 L 3,4.2 C 3,4.09 3.09,4 3.2,4 L 4.8,4 C 4.91,4 5,4.09 5,4.2 L 5,7.8 C 5,7.91 4.91,8 4.8,8 Z", 1], ["M 4.365,11 L 3.2,11 C 3.09,11 3,10.91 3,10.8 L 3,10.2 C 3,10.09 3.09,10 3.2,10 L 5.8,10 C 5.91,10 6,10.09 6,10.2 L 6,10.826 C 6,10.874 5.983,10.92 5.952,10.956 L 4.483,12.67 C 4.372,12.8 4.464,13 4.635,13 L 5.8,13 C 5.91,13 6,13.09 6,13.2 L 6,13.8 C 6,13.91 5.91,14 5.8,14 L 3.2,14 C 3.09,14 3,13.91 3,13.8 L 3,13.174 C 3,13.126 3.017,13.08 3.048,13.044 L 4.517,11.33 C 4.628,11.2 4.536,11 4.365,11 Z", 1]]
  };
  function Icon(name) {
    if (ICON_PARTS[name]) return h("svg", { viewBox: "0 0 24 24", fill: "none", "aria-hidden": true },
      ICON_PARTS[name].map(function (p, i) { return p[1] ? h("path", { key: i, d: p[0], fill: "currentColor" }) : h("path", { key: i, d: p[0], stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }); }));
    return h("svg", { viewBox: "0 0 24 24", fill: "none", "aria-hidden": true },
      h("path", { d: ICONS[name], stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }));
  }

  var ALERT_COLORS = { brand: "info-circle", gray: "info-circle", error: "alert-circle", warning: "alert-circle", success: "check-circle" };

  function Alert(props) {
    var color = ALERT_COLORS[props.color] ? props.color : "brand";
    var placement = props.placement === "floating" ? "floating" : "inline";
    var role = color === "error" || color === "warning" ? "alert" : "status";
    return h("div", { className: cx("aurora-alert", "aurora-alert--" + color, "aurora-alert--" + placement, props.className), role: role },
      h("div", { className: "aurora-alert__inner" },
        h("span", { className: "aurora-alert__icon" }, props.icon || Icon(ALERT_COLORS[color])),
        h("div", { className: "aurora-alert__content" },
          h("div", { className: "aurora-alert__text" },
            props.title ? h("p", { className: "aurora-alert__title" }, props.title) : null,
            props.children ? h("div", { className: "aurora-alert__description" }, props.children) : null),
          props.actions ? h("div", { className: "aurora-alert__actions" }, props.actions) : null)),
      props.onClose ? h("button", { type: "button", className: "aurora-close", "aria-label": props.closeLabel || "Close", onClick: props.onClose }, Icon("x-close")) : null);
  }

  function PageHeader(props) {
    var hasBack = typeof props.onBack === "function";
    var back = null, backMobile = null;
    if (hasBack) {
      var label = props.backLabel || "Back";
      back = h(Button, { hierarchy: "secondary", size: "lg", iconOnly: Icon("chevron-left"), "aria-label": label, onClick: props.onBack, className: "aurora-page-header__back" });
      backMobile = h(Button, { hierarchy: "link", size: "sm", iconLeading: Icon("arrow-left"), onClick: props.onBack, className: "aurora-page-header__back-mobile" }, label);
    }
    return h("header", { className: cx("aurora-page-header", props.className) },
      h("div", { className: "aurora-page-header__inner" },
        backMobile,
        h("div", { className: "aurora-page-header__row" },
          back,
          h("div", { className: "aurora-page-header__text" },
            h("h1", { className: "aurora-page-header__title" }, props.title),
            props.description ? h("p", { className: "aurora-page-header__description" }, props.description) : null),
          props.actions ? h("div", { className: "aurora-page-header__actions" }, props.actions) : null)));
  }

  function SectionFooter(props) {
    return h("footer", { className: cx("aurora-section-footer", props.className) },
      h("div", { className: "aurora-section-footer__inner" },
        props.leading ? h("div", { className: "aurora-section-footer__leading" }, props.leading) : null,
        props.actions ? h("div", { className: "aurora-section-footer__actions" }, props.actions) : null));
  }

  function Breadcrumbs(props) {
    var items = props.items || [];
    var max = props.maxItems;
    var st = React.useState(false), expanded = st[0], setExpanded = st[1];
    var shown = items.map(function (it, i) { return { item: it, index: i }; });
    if (!expanded && max && items.length > max && max >= 2) {
      shown = [shown[0], { ellipsis: true }].concat(shown.slice(items.length - (max - 1)));
    }
    var last = items.length - 1;
    return h("nav", { className: cx("aurora-breadcrumbs", props.className), "aria-label": props.label || "Breadcrumb" },
      h("ol", { className: "aurora-breadcrumbs__list" },
        shown.map(function (s, k) {
          var content;
          if (s.ellipsis) {
            content = h("button", { type: "button", className: "aurora-breadcrumbs__link", "aria-label": "Show all", onClick: function () { setExpanded(true); } }, "...");
          } else if (s.index === last) {
            content = h("span", { className: "aurora-breadcrumbs__current", "aria-current": "page" }, s.item.label);
          } else if (s.item.href) {
            content = h("a", { className: "aurora-breadcrumbs__link", href: s.item.href, onClick: s.item.onClick }, s.item.label);
          } else {
            content = h("button", { type: "button", className: "aurora-breadcrumbs__link", onClick: s.item.onClick }, s.item.label);
          }
          return h("li", { key: k, className: "aurora-breadcrumbs__item" },
            k > 0 ? h("span", { className: "aurora-breadcrumbs__sep", "aria-hidden": true }, Icon("chevron-right")) : null,
            content);
        })));
  }

  var TOOLTIP_PLACEMENTS = ["top", "top-start", "top-end", "bottom", "left", "right"];
  var tooltipSeq = 0;
  function TooltipBubble(props) {
    var placement = TOOLTIP_PLACEMENTS.indexOf(props.placement) >= 0 ? props.placement : "top";
    return h("div", { id: props.id, role: "tooltip", className: cx("aurora-tooltip", props.description && "aurora-tooltip--rich", props.arrow !== false && "aurora-tooltip--arrow-" + placement, props.className) },
      h("p", { className: "aurora-tooltip__title" }, props.title),
      props.description ? h("p", { className: "aurora-tooltip__description" }, props.description) : null,
      props.arrow === false ? null : h("svg", { className: "aurora-tooltip__arrow", viewBox: "0 0 15 8.1", "aria-hidden": true },
        h("path", { d: "M13.571 0C14.462 0 14.908 1.077 14.278 1.707L8.207 7.778C7.817 8.169 7.183 8.169 6.793 7.778L0.722 1.707C0.092 1.077 0.538 0 1.429 0H13.571Z", fill: "currentColor" })));
  }
  function Tooltip(props) {
    var idRef = React.useRef(null);
    if (idRef.current === null) idRef.current = "aurora-tooltip-" + (++tooltipSeq);
    var st = React.useState(false), shown = st[0], setShown = st[1];
    var open = props.open !== undefined ? props.open : shown;
    if (props.children === undefined || props.children === null) {
      return h(TooltipBubble, Object.assign({}, props, { id: idRef.current }));
    }
    var placement = TOOLTIP_PLACEMENTS.indexOf(props.placement) >= 0 ? props.placement : "top";
    var child = React.Children.only(props.children);
    var trigger = React.cloneElement(child, { "aria-describedby": open ? idRef.current : undefined });
    return h("span", {
        className: cx("aurora-tooltip-anchor", "aurora-tooltip-anchor--" + placement),
        onMouseEnter: function () { setShown(true); }, onMouseLeave: function () { setShown(false); },
        onFocus: function () { setShown(true); }, onBlur: function () { setShown(false); },
        onKeyDown: function (e) { if (e.key === "Escape") setShown(false); }
      },
      trigger,
      open ? h(TooltipBubble, { id: idRef.current, title: props.title, description: props.description, placement: placement, arrow: props.arrow }) : null);
  }

  /* ---------- Navigation: icons, logo, sidebar, top bar ---------- */
  var NAV_ICONS = {
    "menu-01": "M3 12L21 12M3 6L21 6M3 18L21 18",
    "x-close": "M18 6L12 12M12 12L6 18M12 12L6 6M12 12L18 18",
    "dashboard": "M 9 21 L 9 13.6 C 9 13.04 9 12.76 9.109 12.55 C 9.205 12.36 9.358 12.2 9.546 12.11 C 9.76 12 10.04 12 10.6 12 L 13.4 12 C 13.96 12 14.24 12 14.454 12.11 C 14.642 12.2 14.795 12.36 14.891 12.55 C 15 12.76 15 13.04 15 13.6 L 15 21 M 11.018 2.76 L 4.235 8.04 C 3.782 8.39 3.555 8.57 3.392 8.79 C 3.247 8.98 3.14 9.2 3.074 9.44 C 3 9.7 3 9.99 3 10.57 L 3 17.8 C 3 18.92 3 19.48 3.218 19.91 C 3.41 20.28 3.716 20.59 4.092 20.78 C 4.52 21 5.08 21 6.2 21 L 17.8 21 C 18.92 21 19.48 21 19.908 20.78 C 20.284 20.59 20.59 20.28 20.782 19.91 C 21 19.48 21 18.92 21 17.8 L 21 10.57 C 21 9.99 21 9.7 20.926 9.44 C 20.86 9.2 20.753 8.98 20.608 8.79 C 20.445 8.57 20.218 8.39 19.765 8.04 L 12.982 2.76 C 12.631 2.49 12.455 2.35 12.261 2.3 C 12.09 2.26 11.91 2.26 11.739 2.3 C 11.545 2.35 11.369 2.49 11.018 2.76 Z",
    "requests": "M 2 12 L 11.642 16.821 C 11.773 16.887 11.839 16.92 11.908 16.932 C 11.969 16.944 12.031 16.944 12.092 16.932 C 12.161 16.92 12.227 16.887 12.358 16.821 L 22 12 M 2 17 L 11.642 21.821 C 11.773 21.887 11.839 21.92 11.908 21.932 C 11.969 21.944 12.031 21.944 12.092 21.932 C 12.161 21.92 12.227 21.887 12.358 21.821 L 22 17 M 2 7 L 11.642 2.179 C 11.773 2.113 11.839 2.081 11.908 2.068 C 11.969 2.056 12.031 2.056 12.092 2.068 C 12.161 2.081 12.227 2.113 12.358 2.179 L 22 7 L 12.358 11.821 C 12.227 11.887 12.161 11.92 12.092 11.932 C 12.031 11.944 11.969 11.944 11.908 11.932 C 11.839 11.92 11.773 11.887 11.642 11.821 L 2 7 Z",
    "notifications": "M 9.354 21 C 10.059 21.622 10.986 22 12 22 C 13.014 22 13.941 21.622 14.646 21 M 18 8 C 18 6.409 17.368 4.883 16.243 3.757 C 15.117 2.632 13.591 2 12 2 C 10.409 2 8.883 2.632 7.757 3.757 C 6.632 4.883 6 6.409 6 8 C 6 11.09 5.22 13.206 4.35 14.605 C 3.615 15.786 3.248 16.376 3.261 16.541 C 3.276 16.723 3.315 16.793 3.462 16.902 C 3.594 17 4.193 17 5.389 17 L 18.611 17 C 19.807 17 20.406 17 20.538 16.902 C 20.685 16.793 20.724 16.723 20.739 16.541 C 20.752 16.376 20.385 15.786 19.65 14.605 C 18.78 13.206 18 11.09 18 8 Z",
    "brands": "M 7.9667 14.722 L 7 22 L 11.5884 19.247 C 11.7381 19.157 11.8129 19.112 11.8928 19.095 C 11.9634 19.079 12.0366 19.079 12.1072 19.095 C 12.1871 19.112 12.2619 19.157 12.4116 19.247 L 17 22 L 16.0343 14.721 M 19 9 C 19 12.866 15.866 16 12 16 C 8.134 16 5 12.866 5 9 C 5 5.134 8.134 2 12 2 C 15.866 2 19 5.134 19 9 Z",
    "users": "M 20 21 C 20 19.604 20 18.907 19.8278 18.339 C 19.44 17.06 18.4395 16.06 17.1611 15.672 C 16.5933 15.5 15.8956 15.5 14.5 15.5 L 9.5 15.5 C 8.1044 15.5 7.4067 15.5 6.8389 15.672 C 5.5605 16.06 4.56 17.06 4.1722 18.339 C 4 18.907 4 19.604 4 21 M 16.5 7.5 C 16.5 9.985 14.4853 12 12 12 C 9.5147 12 7.5 9.985 7.5 7.5 C 7.5 5.015 9.5147 3 12 3 C 14.4853 3 16.5 5.015 16.5 7.5 Z",
    "teams": "M 22 22 L 22 20 C 22 18.136 20.725 16.57 19 16.126 M 15.5 4.291 C 16.966 4.884 18 6.321 18 8 C 18 9.679 16.966 11.116 15.5 11.709 M 17 22 C 17 20.136 17 19.204 16.696 18.469 C 16.29 17.489 15.511 16.71 14.531 16.304 C 13.796 16 12.864 16 11 16 L 8 16 C 6.136 16 5.204 16 4.469 16.304 C 3.489 16.71 2.71 17.489 2.304 18.469 C 2 19.204 2 20.136 2 22 M 13.5 8 C 13.5 10.209 11.709 12 9.5 12 C 7.291 12 5.5 10.209 5.5 8 C 5.5 5.791 7.291 4 9.5 4 C 11.709 4 13.5 5.791 13.5 8 Z",
    "accounts": "M 8 21 L 8 7 C 8 6.07 8 5.605 8.102 5.224 C 8.38 4.188 9.188 3.38 10.224 3.102 C 10.605 3 11.07 3 12 3 C 12.93 3 13.395 3 13.776 3.102 C 14.812 3.38 15.62 4.188 15.898 5.224 C 16 5.605 16 6.07 16 7 L 16 21 M 5.2 21 L 18.8 21 C 19.92 21 20.48 21 20.908 20.782 C 21.284 20.59 21.59 20.284 21.782 19.908 C 22 19.48 22 18.92 22 17.8 L 22 10.2 C 22 9.08 22 8.52 21.782 8.092 C 21.59 7.716 21.284 7.41 20.908 7.218 C 20.48 7 19.92 7 18.8 7 L 5.2 7 C 4.08 7 3.52 7 3.092 7.218 C 2.716 7.41 2.41 7.716 2.218 8.092 C 2 8.52 2 9.08 2 10.2 L 2 17.8 C 2 18.92 2 19.48 2.218 19.908 C 2.41 20.284 2.716 20.59 3.092 20.782 C 3.52 21 4.08 21 5.2 21 Z",
    "settings": "M 15 12 C 15 13.66 13.657 15 12 15 C 10.343 15 9 13.66 9 12 C 9 10.34 10.343 9 12 9 C 13.657 9 15 10.34 15 12 Z M 18.727 14.73 C 18.606 15 18.57 15.31 18.624 15.6 C 18.677 15.9 18.818 16.17 19.027 16.38 L 19.082 16.44 C 19.251 16.61 19.385 16.81 19.476 17.03 C 19.568 17.25 19.615 17.48 19.615 17.72 C 19.615 17.96 19.568 18.2 19.476 18.42 C 19.385 18.64 19.251 18.84 19.082 19.01 C 18.913 19.18 18.712 19.31 18.492 19.4 C 18.271 19.5 18.034 19.54 17.795 19.54 C 17.557 19.54 17.32 19.5 17.099 19.4 C 16.878 19.31 16.678 19.18 16.509 19.01 L 16.455 18.95 C 16.24 18.74 15.968 18.6 15.673 18.55 C 15.378 18.5 15.074 18.53 14.8 18.65 C 14.531 18.77 14.302 18.96 14.14 19.21 C 13.979 19.45 13.892 19.73 13.891 20.03 L 13.891 20.18 C 13.891 20.66 13.699 21.13 13.358 21.47 C 13.017 21.81 12.555 22 12.073 22 C 11.591 22 11.128 21.81 10.787 21.47 C 10.446 21.13 10.255 20.66 10.255 20.18 L 10.255 20.1 C 10.248 19.8 10.15 19.51 9.975 19.26 C 9.8 19.02 9.555 18.83 9.273 18.73 C 8.999 18.61 8.694 18.57 8.399 18.62 C 8.105 18.68 7.832 18.82 7.618 19.03 L 7.564 19.08 C 7.395 19.25 7.194 19.38 6.974 19.48 C 6.753 19.57 6.516 19.62 6.277 19.62 C 6.038 19.62 5.802 19.57 5.581 19.48 C 5.36 19.38 5.16 19.25 4.991 19.08 C 4.822 18.91 4.688 18.71 4.596 18.49 C 4.505 18.27 4.458 18.03 4.458 17.8 C 4.458 17.56 4.505 17.32 4.596 17.1 C 4.688 16.88 4.822 16.68 4.991 16.51 L 5.045 16.45 C 5.255 16.24 5.396 15.97 5.449 15.67 C 5.503 15.38 5.466 15.07 5.345 14.8 C 5.23 14.53 5.039 14.3 4.795 14.14 C 4.551 13.98 4.265 13.89 3.973 13.89 L 3.818 13.89 C 3.336 13.89 2.874 13.7 2.533 13.36 C 2.192 13.02 2 12.55 2 12.07 C 2 11.59 2.192 11.13 2.533 10.79 C 2.874 10.45 3.336 10.25 3.818 10.25 L 3.9 10.25 C 4.201 10.25 4.493 10.15 4.738 9.98 C 4.982 9.8 5.169 9.56 5.273 9.27 C 5.394 9 5.43 8.69 5.376 8.4 C 5.323 8.1 5.182 7.83 4.973 7.62 L 4.918 7.56 C 4.749 7.39 4.615 7.19 4.524 6.97 C 4.432 6.75 4.385 6.52 4.385 6.28 C 4.385 6.04 4.432 5.8 4.524 5.58 C 4.615 5.36 4.749 5.16 4.918 4.99 C 5.087 4.82 5.288 4.69 5.508 4.6 C 5.729 4.5 5.966 4.46 6.205 4.46 C 6.443 4.46 6.68 4.5 6.901 4.6 C 7.122 4.69 7.322 4.82 7.491 4.99 L 7.545 5.05 C 7.76 5.26 8.032 5.4 8.327 5.45 C 8.622 5.5 8.926 5.47 9.2 5.35 L 9.273 5.35 C 9.542 5.23 9.771 5.04 9.932 4.79 C 10.094 4.55 10.181 4.27 10.182 3.97 L 10.182 3.82 C 10.182 3.34 10.373 2.87 10.714 2.53 C 11.055 2.19 11.518 2 12 2 C 12.482 2 12.945 2.19 13.286 2.53 C 13.627 2.87 13.818 3.34 13.818 3.82 L 13.818 3.9 C 13.819 4.19 13.906 4.48 14.068 4.72 C 14.229 4.97 14.458 5.16 14.727 5.27 C 15.001 5.39 15.306 5.43 15.601 5.38 C 15.895 5.32 16.168 5.18 16.382 4.97 L 16.436 4.92 C 16.605 4.75 16.806 4.62 17.026 4.52 C 17.247 4.43 17.484 4.38 17.723 4.38 C 17.962 4.38 18.198 4.43 18.419 4.52 C 18.64 4.62 18.84 4.75 19.009 4.92 C 19.178 5.09 19.312 5.29 19.404 5.51 C 19.495 5.73 19.542 5.97 19.542 6.2 C 19.542 6.44 19.495 6.68 19.404 6.9 C 19.312 7.12 19.178 7.32 19.009 7.49 L 18.955 7.55 C 18.745 7.76 18.604 8.03 18.551 8.33 C 18.497 8.62 18.534 8.93 18.655 9.2 L 18.655 9.27 C 18.77 9.54 18.961 9.77 19.205 9.93 C 19.449 10.09 19.735 10.18 20.027 10.18 L 20.182 10.18 C 20.664 10.18 21.126 10.37 21.467 10.71 C 21.808 11.06 22 11.52 22 12 C 22 12.48 21.808 12.94 21.467 13.29 C 21.126 13.63 20.664 13.82 20.182 13.82 L 20.1 13.82 C 19.807 13.82 19.522 13.91 19.278 14.07 C 19.034 14.23 18.843 14.46 18.727 14.73 Z",
    "issues": "M 18 20 L 18 10 M 12 20 L 12 4 M 6 20 L 6 14",
    "university": "M 5 10 L 5 16.011 C 5 16.37 5 16.55 5.055 16.708 C 5.103 16.848 5.182 16.976 5.286 17.082 C 5.403 17.201 5.563 17.282 5.884 17.442 L 11.284 20.142 C 11.547 20.273 11.678 20.339 11.816 20.365 C 11.937 20.388 12.063 20.388 12.184 20.365 C 12.322 20.339 12.453 20.273 12.716 20.142 L 18.116 17.442 C 18.437 17.282 18.597 17.201 18.714 17.082 C 18.818 16.976 18.897 16.848 18.945 16.708 C 19 16.55 19 16.37 19 16.011 L 19 10 M 2 8.5 L 11.642 3.679 C 11.773 3.613 11.839 3.581 11.908 3.568 C 11.969 3.556 12.031 3.556 12.092 3.568 C 12.161 3.581 12.227 3.613 12.358 3.679 L 22 8.5 L 12.358 13.321 C 12.227 13.387 12.161 13.42 12.092 13.432 C 12.031 13.444 11.969 13.444 11.908 13.432 C 11.839 13.42 11.773 13.387 11.642 13.321 L 2 8.5 Z",
    "use-guide": "M 9.09 9 C 9.325 8.33 9.789 7.77 10.4 7.41 C 11.011 7.05 11.729 6.92 12.427 7.04 C 13.125 7.16 13.759 7.52 14.215 8.06 C 14.671 8.61 14.921 9.29 14.92 10 C 14.92 12 11.92 13 11.92 13 M 12 17 L 12.01 17 M 22 12 C 22 17.52 17.523 22 12 22 C 6.477 22 2 17.52 2 12 C 2 6.48 6.477 2 12 2 C 17.523 2 22 6.48 22 12 Z",
    "trash": "M 16 6 L 16 5.2 C 16 4.08 16 3.52 15.782 3.09 C 15.59 2.72 15.284 2.41 14.908 2.22 C 14.48 2 13.92 2 12.8 2 L 11.2 2 C 10.08 2 9.52 2 9.092 2.22 C 8.716 2.41 8.41 2.72 8.218 3.09 C 8 3.52 8 4.08 8 5.2 L 8 6 M 10 11.5 L 10 16.5 M 14 11.5 L 14 16.5 M 3 6 L 21 6 M 19 6 L 19 17.2 C 19 18.88 19 19.72 18.673 20.36 C 18.385 20.93 17.926 21.39 17.362 21.67 C 16.72 22 15.88 22 14.2 22 L 9.8 22 C 8.12 22 7.28 22 6.638 21.67 C 6.074 21.39 5.615 20.93 5.327 20.36 C 5 19.72 5 18.88 5 17.2 L 5 6",
    "help-center": "M 9.136 9.14 L 4.929 4.93 M 4.929 19.07 L 9.168 14.83 M 14.861 14.86 L 19.068 19.07 M 19.068 4.93 L 14.829 9.17 M 22 12 C 22 17.52 17.523 22 12 22 C 6.477 22 2 17.52 2 12 C 2 6.48 6.477 2 12 2 C 17.523 2 22 6.48 22 12 Z M 16 12 C 16 14.21 14.209 16 12 16 C 9.791 16 8 14.21 8 12 C 8 9.79 9.791 8 12 8 C 14.209 8 16 9.79 16 12 Z",
    "my-designers": "M 11.993 5.136 C 9.994 2.798 6.66 2.17 4.155 4.31 C 1.65 6.45 1.297 10.029 3.264 12.56 C 4.9 14.665 9.85 19.104 11.472 20.541 C 11.654 20.702 11.744 20.782 11.85 20.814 C 11.943 20.841 12.044 20.841 12.136 20.814 C 12.242 20.782 12.333 20.702 12.514 20.541 C 14.137 19.104 19.086 14.665 20.722 12.56 C 22.689 10.029 22.38 6.428 19.832 4.31 C 17.283 2.192 13.993 2.798 11.993 5.136 Z",
    "my-files": "M 13 7 L 11.884 4.769 C 11.563 4.127 11.403 3.806 11.163 3.571 C 10.952 3.364 10.696 3.206 10.416 3.109 C 10.099 3 9.74 3 9.022 3 L 5.2 3 C 4.08 3 3.52 3 3.092 3.218 C 2.716 3.41 2.41 3.716 2.218 4.092 C 2 4.52 2 5.08 2 6.2 L 2 7 M 2 7 L 17.2 7 C 18.88 7 19.72 7 20.362 7.327 C 20.926 7.615 21.385 8.074 21.673 8.638 C 22 9.28 22 10.12 22 11.8 L 22 16.2 C 22 17.88 22 18.72 21.673 19.362 C 21.385 19.926 20.926 20.385 20.362 20.673 C 19.72 21 18.88 21 17.2 21 L 6.8 21 C 5.12 21 4.28 21 3.638 20.673 C 3.074 20.385 2.615 19.926 2.327 19.362 C 2 18.72 2 17.88 2 16.2 L 2 7 Z",
    "design-library": "M 20 19 L 20 16 L 7 16 C 5.343 16 4 17.343 4 19 M 8.8 22 L 16.8 22 C 17.92 22 18.48 22 18.908 21.782 C 19.284 21.59 19.59 21.284 19.782 20.908 C 20 20.48 20 19.92 20 18.8 L 20 5.2 C 20 4.08 20 3.52 19.782 3.092 C 19.59 2.716 19.284 2.41 18.908 2.218 C 18.48 2 17.92 2 16.8 2 L 8.8 2 C 7.12 2 6.28 2 5.638 2.327 C 5.074 2.615 4.615 3.074 4.327 3.638 C 4 4.28 4 5.12 4 6.8 L 4 17.2 C 4 18.88 4 19.72 4.327 20.362 C 4.615 20.926 5.074 21.385 5.638 21.673 C 6.28 22 7.12 22 8.8 22 Z",
    "knowledge": "M 12 9.4 C 12 7.16 12 6.04 12.436 5.184 C 12.819 4.431 13.431 3.819 14.184 3.436 C 15.04 3 16.16 3 18.4 3 L 18.8 3 C 19.92 3 20.48 3 20.908 3.218 C 21.284 3.41 21.59 3.716 21.782 4.092 C 22 4.52 22 5.08 22 6.2 L 22 14.8 C 22 15.92 22 16.48 21.782 16.908 C 21.59 17.284 21.284 17.59 20.908 17.782 C 20.48 18 19.92 18 18.8 18 L 17.425 18 C 16.173 18 15.547 18 14.978 18.173 C 14.475 18.325 14.007 18.576 13.601 18.91 C 13.142 19.287 12.795 19.808 12.1 20.85 L 12 21 L 11.9 20.85 C 11.205 19.808 10.858 19.287 10.399 18.91 C 9.993 18.576 9.525 18.325 9.022 18.173 C 8.453 18 7.827 18 6.575 18 L 5.2 18 C 4.08 18 3.52 18 3.092 17.782 C 2.716 17.59 2.41 17.284 2.218 16.908 C 2 16.48 2 15.92 2 14.8 L 2 6.2 C 2 5.08 2 4.52 2.218 4.092 C 2.41 3.716 2.716 3.41 3.092 3.218 C 3.52 3 4.08 3 5.2 3 L 5.6 3 C 7.84 3 8.96 3 9.816 3.436 C 10.569 3.819 11.181 4.431 11.564 5.184 C 12 6.04 12 7.16 12 9.4 Z M 12 21 L 12 9.4",
    "layout-left": "M 9 3 L 9 21 M 7.8 3 L 16.2 3 C 17.88 3 18.72 3 19.362 3.327 C 19.926 3.615 20.385 4.074 20.673 4.638 C 21 5.28 21 6.12 21 7.8 L 21 16.2 C 21 17.88 21 18.72 20.673 19.362 C 20.385 19.926 19.926 20.385 19.362 20.673 C 18.72 21 17.88 21 16.2 21 L 7.8 21 C 6.12 21 5.28 21 4.638 20.673 C 4.074 20.385 3.615 19.926 3.327 19.362 C 3 18.72 3 17.88 3 16.2 L 3 7.8 C 3 6.12 3 5.28 3.327 4.638 C 3.615 4.074 4.074 3.615 4.638 3.327 C 5.28 3 6.12 3 7.8 3 Z",
    "search-lg": "M 21 21 L 17.5 17.5 M 20 11.5 C 20 16.19 16.194 20 11.5 20 C 6.806 20 3 16.19 3 11.5 C 3 6.81 6.806 3 11.5 3 C 16.194 3 20 6.81 20 11.5 Z"
  };
  function NavIcon(name, size) {
    return h("svg", { viewBox: "0 0 24 24", fill: "none", width: size || 20, height: size || 20, "aria-hidden": true },
      h("path", { d: NAV_ICONS[name], stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }));
  }
  var WORDMARK = [["M11.1374 23.7482V13.8644C11.1374 11.4568 10.3049 10.3344 8.35304 10.3344C6.20861 10.3344 5.31192 11.5211 5.31192 13.9287V23.7482H0V5.93756H4.96087V7.83026H5.02506C6.14442 6.00192 7.71312 5.32812 9.85755 5.32812C13.0571 5.32812 16.4513 7.12427 16.4513 12.388V23.7482H11.1374Z", "text"], ["M28.9648 24.2933C23.5566 24.2933 19.3961 20.2827 19.3961 14.8258C19.3961 9.36896 23.6529 5.35829 28.9648 5.35829C34.2768 5.35829 38.5335 9.36896 38.5335 14.7614C38.5335 20.1539 34.3089 24.2913 28.9648 24.2913V24.2933ZM33.2216 14.8258C33.2216 12.4504 31.4302 10.3324 28.9327 10.3324C26.5957 10.3324 24.7081 12.386 24.7081 14.8258C24.7081 17.2656 26.5636 19.3192 28.9648 19.3192C31.366 19.3192 33.2216 17.2012 33.2216 14.8258Z", "text"], ["M41.2216 23.7482V0H46.5335V23.7462H41.2216V23.7482Z", "text"], ["M50.375 4.04486V0H55.6869V4.04285H50.375V4.04486ZM50.375 23.7482V5.93756H55.6869V23.7482H50.375Z", "text"], ["M81.4843 23.7482V14.154C81.4843 11.3622 80.5876 10.3344 78.7641 10.3344C76.7481 10.3344 75.8193 11.5533 75.8193 13.8966V23.7482H70.5074V13.9287C70.5074 11.6177 69.6749 10.3344 67.8514 10.3344C65.7712 10.3344 64.8424 11.682 64.8424 14.154V23.7482H59.5305V5.93756H64.4913V7.83026H64.5555C65.4843 6.16082 67.1794 5.32812 69.4522 5.32812C71.725 5.32812 73.4522 6.48264 74.5716 8.50407C75.8514 6.48264 77.7711 5.32812 80.2044 5.32812C84.1723 5.32812 86.7982 7.76791 86.7982 12.74V23.7462H81.4863L81.4843 23.7482Z", "text"], ["M90.5414 4.04486V0H95.8533V4.04285H90.5414V4.04486ZM90.5414 23.7482V5.93756H95.8533V23.7482H90.5414Z", "text"], ["M100.911 23.7482V9.98042H98.2866V5.93756H100.911V0H106.222V5.93756H108.782V9.98042H106.222V23.7482H100.911Z", "text"], ["M111.059 1.11353e-06V4.00263H116.169L111.763 8.41959L114.586 11.2496L118.993 6.83262V11.9073H122.985V1.11353e-06H111.059Z", "arrow"]];
  function Wordmark() {
    return h("span", { className: "aurora-logo-wordmark", role: "img", "aria-label": "Studio", style: { font: "600 16px/1 Inter, sans-serif", letterSpacing: "-0.02em", color: "currentColor", display: "inline-flex", alignItems: "center", width: "auto", height: "auto" } }, "studio");
  }
  var NAV_ITEMS = {
    "dashboard": "Dashboard", "requests": "Requests", "notifications": "Notifications", "brands": "Brands", "users": "Users",
    "teams": "Teams", "accounts": "Accounts", "settings": "Settings", "issues": "Issues", "university": "University",
    "use-guide": "Use guide", "trash": "Trash", "my-designers": "My designers", "my-files": "My files",
    "design-library": "Design library", "knowledge": "Knowledge"
  };
  var SIDEBAR_ROLES = {
    "customer-owner": { items: ["requests", "notifications", "brands", "users", "my-designers", "my-files", "design-library", "university"], plan: "manage" },
    "customer-admin": { items: ["requests", "notifications", "brands", "users", "my-designers", "my-files", "university"], plan: "plain" },
    "customer-collaborator": { items: ["requests", "notifications", "brands", "my-designers", "university"], plan: "cycle" },
    "superadmin": { items: ["dashboard", "requests", "notifications", "brands", "users", "teams", "accounts", "settings", "issues", "university", "use-guide", "trash"] },
    "designer": { items: ["dashboard", "requests", "notifications", "brands", "university"] },
    "team-leader": { items: ["dashboard", "requests", "notifications", "brands", "users", "accounts", "issues", "knowledge", "university"] },
    "customer-success": { items: ["dashboard", "requests", "notifications", "brands", "users", "accounts", "issues", "knowledge", "university"] }
  };

  function useNarrow(query) {
    var get = function () { return typeof window !== "undefined" && window.matchMedia ? window.matchMedia(query).matches : false; };
    var st = React.useState(get), v = st[0], set = st[1];
    React.useEffect(function () {
      if (!window.matchMedia) return undefined;
      var mq = window.matchMedia(query), on = function () { set(mq.matches); };
      on(); mq.addEventListener ? mq.addEventListener("change", on) : mq.addListener(on);
      return function () { mq.removeEventListener ? mq.removeEventListener("change", on) : mq.removeListener(on); };
    }, [query]);
    return v;
  }

  function SidebarMenu(props) {
    var role = SIDEBAR_ROLES[props.role] ? props.role : "customer-owner";
    var conf = SIDEBAR_ROLES[role];
    var ids = props.items || conf.items;
    var active = props.active || ids[0];
    var narrow = useNarrow("(max-width: 639px)");
    var mode = props.mode === "drawer" || props.mode === "desktop" ? props.mode : (narrow ? "drawer" : "desktop");
    var isDrawer = mode === "drawer";
    var collapsed = !isDrawer && !!props.collapsed;
    var open = !!props.open;
    var close = function () { if (props.onClose) props.onClose(); };
    var panelRef = React.useRef(null);
    React.useEffect(function () {
      if (!isDrawer || !open) return undefined;
      var onKey = function (e) { if (e.key === "Escape") close(); };
      document.addEventListener("keydown", onKey);
      if (panelRef.current) { var f = panelRef.current.querySelector("button"); if (f) f.focus(); }
      return function () { document.removeEventListener("keydown", onKey); };
    }, [isDrawer, open]);
    var go = function (id) { return function (e) { if (props.onNavigate) props.onNavigate(id, e); if (isDrawer) close(); }; };
    var plan = props.plan || { name: "Digital Ads - Starter", cycle: "Monthly" };
    function item(id) {
      var label = NAV_ITEMS[id] || id;
      var isActive = id === active;
      var btn = h("button", { type: "button", className: cx("aurora-sidebar__item", isActive && "is-active"), "aria-current": isActive ? "page" : undefined, "aria-label": collapsed ? label : undefined, onClick: go(id) },
        h("span", { className: "aurora-sidebar__icon" }, NavIcon(id)),
        collapsed ? null : h("span", { className: "aurora-sidebar__label" }, label));
      return h("li", { key: id }, collapsed ? h(Tooltip, { title: label, placement: "right" }, btn) : btn);
    }
    var planCard = null;
    if (!collapsed && conf.plan && props.plan !== false) {
      planCard = h("div", { className: "aurora-sidebar__plan" },
        h("p", { className: "aurora-sidebar__plan-label" }, "Current plan"),
        h("p", { className: "aurora-sidebar__plan-name" }, plan.name),
        conf.plan === "manage" ? h(Button, { hierarchy: "link-color", size: "sm", className: "aurora-sidebar__plan-action", onClick: props.onManagePlan }, "Manage plan") : null,
        conf.plan === "cycle" && plan.cycle ? h("span", { className: "aurora-sidebar__plan-badge" }, plan.cycle) : null);
    }
    var help = h("button", { type: "button", className: "aurora-sidebar__help", "aria-label": collapsed ? "Help center" : undefined, onClick: go("help-center") },
      h("span", { className: "aurora-sidebar__icon" }, NavIcon("help-center")),
      collapsed ? null : h("span", { className: "aurora-sidebar__label" }, "Help center"));
    var nav = h("nav", { className: cx("aurora-sidebar", collapsed && "aurora-sidebar--collapsed", isDrawer && "aurora-sidebar--drawer", !isDrawer && props.className), "aria-label": props.label || "Main", "data-role": role },
      isDrawer ? h("div", { className: "aurora-sidebar__drawer-head" },
        h("button", { type: "button", className: "aurora-topbar__icon-btn", "aria-label": "Close menu", onClick: close }, NavIcon("x-close", 24)),
        h(Wordmark)) : null,
      h("ul", { className: "aurora-sidebar__list" }, ids.map(item)),
      h("div", { className: "aurora-sidebar__footer" }, planCard, collapsed ? h(Tooltip, { title: "Help center", placement: "right" }, help) : help));
    if (!isDrawer) return nav;
    if (!open) return null;
    return h("div", { className: cx("aurora-drawer", props.className) },
      h("div", { className: "aurora-drawer__backdrop", onClick: close, "aria-hidden": true }),
      h("div", { className: "aurora-drawer__panel", ref: panelRef, role: "dialog", "aria-modal": true, "aria-label": props.label || "Main menu" }, nav));
  }

  function TopbarNavigation(props) {
    var avatar = props.avatar || {};
    var expanded = props.menuOpen !== undefined ? !!props.menuOpen : !props.sidebarCollapsed;
    var ns = React.useState(false), notifOpen = ns[0], setNotifOpen = ns[1];
    var as = React.useState(false), acctOpen = as[0], setAcctOpen = as[1];
    var notifRef = React.useRef(null), acctRef = React.useRef(null);
    useDismiss(notifRef, notifOpen, function () { setNotifOpen(false); });
    useDismiss(acctRef, acctOpen, function () { setAcctOpen(false); });
    var hasPanel = !!props.notificationsPanel, hasMenu = !!props.accountMenu;
    var panel = hasPanel && notifOpen ? React.cloneElement(props.notificationsPanel, {
      onClose: function () { setNotifOpen(false); if (props.notificationsPanel.props.onClose) props.notificationsPanel.props.onClose(); } }) : null;
    var menu = hasMenu && acctOpen ? React.cloneElement(props.accountMenu, {
      autoFocus: true,
      onSelect: function (id, e) { setAcctOpen(false); if (props.accountMenu.props.onSelect) props.accountMenu.props.onSelect(id, e); },
      onAccountChange: function (id) { setAcctOpen(false); if (props.accountMenu.props.onAccountChange) props.accountMenu.props.onAccountChange(id); } }) : null;
    return h("header", { className: cx("aurora-topbar", props.className) },
      h("div", { className: "aurora-topbar__brand" },
        h("button", { type: "button", className: cx("aurora-topbar__icon-btn aurora-topbar__toggle", expanded && "is-current"), "aria-label": "Menu", "aria-expanded": expanded, onClick: props.onToggleSidebar }, NavIcon("menu-01", 24)),
        h("a", { className: "aurora-topbar__logo", href: props.homeHref || "#", onClick: props.onHome }, h(Wordmark))),
      h("div", { className: "aurora-topbar__actions" },
        h("button", { type: "button", className: "aurora-topbar__icon-btn", "aria-label": "Search", onClick: props.onSearch }, NavIcon("search-lg")),
        h("span", { className: "aurora-topbar__anchor", ref: notifRef },
          h("button", { type: "button", className: cx("aurora-topbar__icon-btn aurora-topbar__notif", notifOpen && "is-open"), "aria-label": "Notifications",
            "aria-haspopup": hasPanel ? "dialog" : undefined, "aria-expanded": hasPanel ? notifOpen : undefined,
            onClick: function (e) { if (hasPanel) setNotifOpen(!notifOpen); if (props.onNotifications) props.onNotifications(e); } },
            NavIcon("notifications"), props.unreadNotifications ? h("span", { className: "aurora-topbar__unread", "aria-hidden": true }) : null),
          panel ? h("div", { className: "aurora-topbar__popover aurora-topbar__popover--notifications" }, panel) : null),
        h("span", { className: "aurora-topbar__anchor", ref: acctRef },
          h("button", { type: "button", className: cx("aurora-topbar__avatar", acctOpen && "is-open"), "aria-label": avatar.name ? "Account: " + avatar.name : "Account",
            "aria-haspopup": hasMenu ? "menu" : undefined, "aria-expanded": hasMenu ? acctOpen : undefined,
            onClick: function (e) { if (hasMenu) setAcctOpen(!acctOpen); if (props.onAccount) props.onAccount(e); } },
            avatar.src ? h("img", { src: avatar.src, alt: "" }) : h("span", { className: "aurora-topbar__initials" }, avatar.initials || "")),
          menu ? h("div", { className: "aurora-topbar__popover aurora-topbar__popover--account" }, menu) : null)));
  }

  /* Closes a popover on outside pointer-down and Escape, returning focus to its trigger. */
  function useDismiss(ref, open, close) {
    var closeRef = React.useRef(close); closeRef.current = close;
    React.useEffect(function () {
      if (!open) return;
      var onDown = function (e) { if (ref.current && !ref.current.contains(e.target)) closeRef.current(); };
      var onKey = function (e) {
        if (e.key !== "Escape") return;
        if (ref.current && ref.current.contains(document.activeElement)) {
          var t = ref.current.querySelector("button"); closeRef.current(); if (t) t.focus();
        } else closeRef.current();
      };
      document.addEventListener("mousedown", onDown);
      document.addEventListener("keydown", onKey);
      return function () { document.removeEventListener("mousedown", onDown); document.removeEventListener("keydown", onKey); };
    }, [open]);
  }

  /* ---------- Search (command palette) ---------- */
  var SEARCH_ICONS = {
    "search": "M 21 21 L 17.5 17.5 M 20 11.5 C 20 16.19 16.194 20 11.5 20 C 6.806 20 3 16.19 3 11.5 C 3 6.81 6.806 3 11.5 3 C 16.194 3 20 6.81 20 11.5 Z",
    "arrow-left": "M19 12L5 12M12 5L5 12L12 19",
    "arrow-right": "M5 12H19M12 19L19 12L12 5",
    "x-close": "M18 6L6 18M6 6L18 18",
    "clock-rewind": "M22.7 13.5L20.7005 11.5L18.7 13.5M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C15.3019 3 18.1885 4.77814 19.7545 7.42909M12 7V12L15 14",
    "file": "M14 2.26946V6.4C14 6.96005 14 7.24008 14.109 7.45399C14.2049 7.64215 14.3578 7.79513 14.546 7.89101C14.7599 8 15.0399 8 15.6 8H19.7305M20 9.98822V17.2C20 18.8802 20 19.7202 19.673 20.362C19.3854 20.9265 18.9265 21.3854 18.362 21.673C17.7202 22 16.8802 22 15.2 22H8.8C7.11984 22 6.27976 22 5.63803 21.673C5.07354 21.3854 4.6146 20.9265 4.32698 20.362C4 19.7202 4 18.8802 4 17.2V6.8C4 5.11984 4 4.27976 4.32698 3.63803C4.6146 3.07354 5.07354 2.6146 5.63803 2.32698C6.27976 2 7.11984 2 8.8 2H12.0118C12.7455 2 13.1124 2 13.4577 2.08289C13.7638 2.15638 14.0564 2.27759 14.3249 2.44208C14.6276 2.6276 14.887 2.88703 15.4059 3.40589L18.5941 6.59411C19.113 7.11297 19.3724 7.3724 19.5579 7.67515C19.7224 7.94356 19.8436 8.2362 19.9171 8.5423C20 8.88757 20 9.25445 20 9.98822Z",
    "plus": "M12 5V19M5 12H19",
    "upload": "M4 16.2422C2.79401 15.435 2 14.0602 2 12.5C2 10.1564 3.79151 8.23129 6.07974 8.01937C6.54781 5.17213 9.02024 3 12 3C14.9798 3 17.4522 5.17213 17.9203 8.01937C20.2085 8.23129 22 10.1564 22 12.5C22 14.0602 21.206 15.435 20 16.2422M16 16L12 12L8 16M12 12V21",
    "users-plus": "M19 21V15M16 18H22M12 15H8C6.13623 15 5.20435 15 4.46927 15.3045C3.48915 15.7105 2.71046 16.4892 2.30448 17.4693C2 18.2044 2 19.1362 2 21M15.5 3.29076C16.9659 3.88415 18 5.32131 18 7C18 8.67869 16.9659 10.1159 15.5 10.7092M13.5 7C13.5 9.20914 11.7091 11 9.5 11C7.29086 11 5.5 9.20914 5.5 7C5.5 4.79086 7.29086 3 9.5 3C11.7091 3 13.5 4.79086 13.5 7Z"
  };
  var SEARCH_TYPE_ICON = { request: ["nav", "requests"], brand: ["nav", "brands"], file: ["s", "file"], user: ["nav", "users"], action: ["s", "plus"] };
  function SIcon(name, size) {
    var d = SEARCH_ICONS[name] || NAV_ICONS[name];
    return h("svg", { viewBox: "0 0 24 24", fill: "none", width: size || 20, height: size || 20, "aria-hidden": true },
      h("path", { d: d, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }));
  }
  function Kbd(props) { return h("kbd", { className: "aurora-kbd" }, props.children); }
  var IS_MAC = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent || "");
  var SEARCH_CATEGORIES = [{ id: "all", label: "All" }, { id: "requests", label: "Requests" }, { id: "brands", label: "Brands" }, { id: "files", label: "Files" }, { id: "users", label: "Users" }];

  function highlightText(text, q) {
    if (!q || typeof text !== "string") return text;
    var i = text.toLowerCase().indexOf(q.toLowerCase());
    if (i < 0) return text;
    return [text.slice(0, i), h("mark", { key: "m", className: "aurora-search__match" }, text.slice(i, i + q.length)), text.slice(i + q.length)];
  }

  function SearchTrigger(props) {
    var onOpen = props.onOpen;
    React.useEffect(function () {
      if (props.shortcut === false || !onOpen) return;
      var onKey = function (e) { if ((e.metaKey || e.ctrlKey) && (e.key === "k" || e.key === "K")) { e.preventDefault(); onOpen(); } };
      document.addEventListener("keydown", onKey);
      return function () { document.removeEventListener("keydown", onKey); };
    }, [onOpen, props.shortcut]);
    return h("button", { type: "button", className: cx("aurora-search-trigger", props.className), onClick: onOpen, "aria-haspopup": "dialog", "aria-keyshortcuts": "Meta+K Control+K" },
      h("span", { className: "aurora-search-trigger__icon" }, SIcon("search")),
      h("span", { className: "aurora-search-trigger__text" }, props.placeholder || "Search requests, brands, files…"),
      props.shortcut === false ? null : h(Kbd, null, IS_MAC ? "⌘K" : "Ctrl K"));
  }

  function Search(props) {
    var idRef = React.useRef(null);
    if (!idRef.current) idRef.current = "aurora-search-" + Math.random().toString(36).slice(2, 8);
    var id = idRef.current;
    var modal = props.modal !== false;
    var qs = React.useState(""), qInner = qs[0], setQInner = qs[1];
    var query = props.query != null ? props.query : qInner;
    var setQuery = function (v) { if (props.query == null) setQInner(v); if (props.onQueryChange) props.onQueryChange(v); };
    var cs = React.useState("all"), cInner = cs[0], setCInner = cs[1];
    var category = props.category || cInner;
    var categories = props.categories || SEARCH_CATEGORIES;
    var setCategory = function (v) { if (!props.category) setCInner(v); if (props.onCategoryChange) props.onCategoryChange(v); };
    var counts = props.counts || {};
    var groups = props.groups || [];
    var flat = [];
    groups.forEach(function (g) { (g.items || []).forEach(function (it) { flat.push(it); }); });
    var as = React.useState(0), active = as[0], setActive = as[1];
    React.useEffect(function () { setActive(0); }, [query, category, flat.length]);
    var inputRef = React.useRef(null), listRef = React.useRef(null);
    React.useEffect(function () { if (props.autoFocus !== false && inputRef.current) inputRef.current.focus({ preventScroll: true }); }, []);
    React.useEffect(function () {
      if (!listRef.current) return;
      var el = listRef.current.querySelector('[data-index="' + active + '"]');
      if (el && el.scrollIntoView) el.scrollIntoView({ block: "nearest" });
    }, [active]);
    var close = function () { if (props.onClose) props.onClose(); };
    var choose = function (it) { if (it && props.onSelect) props.onSelect(it); };
    var onKeyDown = function (e) {
      if (e.key === "ArrowDown") { e.preventDefault(); setActive(Math.min(active + 1, flat.length - 1)); }
      else if (e.key === "ArrowUp") { e.preventDefault(); setActive(Math.max(active - 1, 0)); }
      else if (e.key === "Enter") { e.preventDefault(); choose(flat[active]); }
      else if (e.key === "Escape") { e.preventDefault(); close(); }
      else if (e.key === "Tab" && categories.length > 1) {
        e.preventDefault();
        var i = categories.findIndex(function (c) { return c.id === category; });
        var n = (i + (e.shiftKey ? -1 : 1) + categories.length) % categories.length;
        setCategory(categories[n].id);
      }
    };
    var activeItem = flat[active];
    var hl = props.highlight === false ? "" : query;
    var catLabel = (categories.find(function (c) { return c.id === category; }) || {}).label || "";

    var body;
    if (props.loading) {
      body = h("div", { className: "aurora-search__skeleton", "aria-busy": true, "aria-label": "Loading results" },
        [0, 1, 2, 3, 4].map(function (i) {
          return h("div", { key: i, className: "aurora-search__skeleton-row" },
            h("span", { className: "aurora-search__skeleton-icon" }),
            h("span", { className: "aurora-search__skeleton-lines" }, h("span", { style: { width: i % 2 ? "52%" : "64%" } }), h("span", { style: { width: "36%" } })));
        }));
    } else if (query && flat.length === 0) {
      var scoped = category !== "all";
      body = h("div", { className: "aurora-search__empty" },
        h("span", { className: "aurora-search__empty-icon" }, SIcon("search", 24)),
        h("p", { className: "aurora-search__empty-title" }, props.emptyTitle || ("No " + (scoped ? catLabel.toLowerCase() : "results") + " match “" + query + "”")),
        h("p", { className: "aurora-search__empty-text" }, props.emptyText || (scoped ? "Check the spelling, or search in all categories." : "Check the spelling or try a different term.")),
        h("div", { className: "aurora-search__empty-actions" },
          h(Button, { hierarchy: "secondary", size: "sm", onClick: function () { setQuery(""); if (inputRef.current) inputRef.current.focus(); } }, "Clear search"),
          scoped ? h(Button, { hierarchy: "primary", size: "sm", onClick: function () { setCategory("all"); } }, "Search all categories") : null));
    } else {
      var idx = -1;
      body = h("div", { className: "aurora-search__list", role: "listbox", id: id + "-list", "aria-label": "Search results", ref: listRef },
        groups.map(function (g, gi) {
          var headId = id + "-g" + gi;
          return h("div", { key: g.id || gi, className: "aurora-search__group", role: g.label ? "group" : undefined, "aria-labelledby": g.label ? headId : undefined },
            g.label ? h("div", { className: "aurora-search__group-label", id: headId }, g.icon ? SIcon(g.icon, 16) : null, g.label) : null,
            (g.items || []).map(function (it) {
              idx++;
              var i = idx, sel = i === active;
              var ic = SEARCH_TYPE_ICON[it.type] || SEARCH_TYPE_ICON.request;
              var lead = it.type === "user"
                ? h("span", { className: "aurora-search__avatar" }, it.avatar ? h("img", { src: it.avatar, alt: "" }) : (it.initials || ""))
                : h("span", { className: "aurora-search__icon" }, SIcon(it.icon || ic[1], 16));
              return h("div", { key: it.id || i, id: id + "-o" + i, "data-index": i, role: "option", "aria-selected": sel,
                  className: cx("aurora-search__row", sel && "is-active"),
                  onMouseMove: function () { if (active !== i) setActive(i); },
                  onMouseDown: function (e) { e.preventDefault(); },
                  onClick: function () { choose(it); } },
                lead,
                h("span", { className: "aurora-search__text" },
                  h("span", { className: "aurora-search__title" }, highlightText(it.title, hl)),
                  it.meta ? h("span", { className: "aurora-search__meta" }, it.meta) : null),
                h("span", { className: "aurora-search__trailing" },
                  it.trailing ? h("span", { className: "aurora-search__time" }, it.trailing) : null,
                  sel ? h(Kbd, null, "Enter") : null));
            }),
            g.moreLabel ? h("div", { className: "aurora-search__more" },
              h(Button, { hierarchy: "link-color", size: "sm", iconTrailing: SIcon("arrow-right"), onClick: g.onMore }, g.moreLabel)) : null);
        }));
    }

    var panel = h("div", { className: cx("aurora-search", !modal && "aurora-search--static", props.className), role: modal ? "dialog" : undefined, "aria-modal": modal ? true : undefined, "aria-label": "Search", onKeyDown: onKeyDown },
      h("div", { className: "aurora-search__input-row" },
        h("button", { type: "button", className: "aurora-search__back", "aria-label": "Close search", onClick: close }, SIcon("arrow-left")),
        h("span", { className: "aurora-search__lead" }, SIcon("search")),
        h("input", { ref: inputRef, className: "aurora-search__input", type: "text", value: query, placeholder: props.placeholder || "Search requests, brands, files and users",
          onChange: function (e) { setQuery(e.target.value); },
          role: "combobox", "aria-expanded": true, "aria-controls": id + "-list", "aria-autocomplete": "list",
          "aria-activedescendant": activeItem && !props.loading ? id + "-o" + active : undefined }),
        query ? h("button", { type: "button", className: "aurora-search__clear", "aria-label": "Clear search", onClick: function () { setQuery(""); if (inputRef.current) inputRef.current.focus(); } }, SIcon("x-close", 12)) : null,
        h("span", { className: "aurora-search__esc" }, h(Kbd, null, "Esc"))),
      h("div", { className: cx("aurora-search__tabs", props.filters && "has-filters"), role: "tablist", "aria-label": "Categories" },
        categories.map(function (c) {
          var cur = c.id === category, n = counts[c.id];
          return h("button", { key: c.id, type: "button", role: "tab", "aria-selected": cur, tabIndex: -1,
              className: cx("aurora-search__tab", cur && "is-current"), onClick: function () { setCategory(c.id); if (inputRef.current) inputRef.current.focus(); } },
            c.label, n != null && n > 0 ? h("span", { className: "aurora-search__count" }, n) : null);
        })),
      props.filters ? h("div", { className: "aurora-search__filters" }, props.filters) : null,
      h("div", { className: "aurora-search__body" }, body),
      h("div", { className: "aurora-search__footer", "aria-hidden": true },
        h("span", null, h(Kbd, null, "↑"), h(Kbd, null, "↓"), "Navigate"),
        h("span", null, h(Kbd, null, "Enter"), "Open"),
        h("span", null, h(Kbd, null, "Tab"), "Switch category"),
        h("span", null, h(Kbd, null, "Esc"), "Close")));

    if (!modal) return panel;
    if (props.open === false) return null;
    return h("div", { className: "aurora-search-overlay", onMouseDown: function (e) { if (e.target === e.currentTarget) close(); } }, panel);
  }

  /* ---------- Avatar, AvatarGroup, Badge (Aurora 4.0) ---------- */
  var AVATAR_SIZES = ["xs", "sm", "md", "lg", "xl", "2xl"];
  function Avatar(props) {
    var size = AVATAR_SIZES.indexOf(props.size) >= 0 ? props.size : "md";
    var interactive = typeof props.onClick === "function" || !!props.href;
    var label = props.name || props.alt;
    var inner;
    if (props.src) inner = h("img", { className: "aurora-avatar__img", src: props.src, alt: interactive ? "" : (props.alt != null ? props.alt : (props.name || "")) });
    else if (props.initials) inner = h("span", { className: "aurora-avatar__initials", "aria-hidden": label ? true : undefined }, props.initials);
    else inner = h("span", { className: "aurora-avatar__placeholder", "aria-hidden": true }, Icon("user-01"));
    var cls = cx("aurora-avatar", "aurora-avatar--" + size, props.contrastBorder && props.src && "aurora-avatar--contrast", interactive && "aurora-avatar--interactive", props.className);
    var children = [inner, props.src && props.contrastBorder ? h("span", { key: "c", className: "aurora-avatar__contrast", "aria-hidden": true }) : null];
    if (props.href) return h("a", { className: cls, href: props.href, onClick: props.onClick, "aria-label": label, title: props.name }, children);
    if (interactive) return h("button", { type: "button", className: cls, onClick: props.onClick, "aria-label": label, title: props.name }, children);
    return h("span", { className: cls, role: !props.src && label ? "img" : undefined, "aria-label": !props.src && label ? label : undefined, title: props.name }, children);
  }

  var GROUP_SIZES = ["xs", "sm", "md"];
  function AvatarGroup(props) {
    var size = GROUP_SIZES.indexOf(props.size) >= 0 ? props.size : "sm";
    var list = props.avatars || [];
    var max = props.max && props.max > 0 ? props.max : list.length;
    var shown = list.slice(0, max);
    var rest = props.total != null ? Math.max(0, props.total - shown.length) : list.length - shown.length;
    return h("div", { className: cx("aurora-avatar-group", "aurora-avatar-group--" + size, props.className), role: "group", "aria-label": props.label || "People" },
      h("div", { className: "aurora-avatar-group__stack" },
        shown.map(function (a, i) {
          return h(Avatar, { key: a.id || i, size: size, src: a.src, initials: a.initials, name: a.name, alt: a.name, className: "aurora-avatar-group__item" });
        }),
        rest > 0 ? h("span", { className: "aurora-avatar-group__more", title: rest + " more", "aria-label": rest + " more" }, "+" + rest) : null),
      typeof props.onAdd === "function" ? h("button", { type: "button", className: "aurora-avatar-group__add", "aria-label": props.addLabel || "Add people", onClick: props.onAdd }, Icon("plus")) : null);
  }

  var BADGE_COLORS = ["gray", "brand", "error", "warning", "success", "gray-blue", "blue", "blue-light", "indigo", "purple", "pink", "orange"];
  var BADGE_SIZES = ["sm", "md", "lg"];
  function badgeIcon(v, fallback) { return v === true ? Icon(fallback) : v; }
  function Badge(props) {
    var color = BADGE_COLORS.indexOf(props.color) >= 0 ? props.color : "gray";
    var size = BADGE_SIZES.indexOf(props.size) >= 0 ? props.size : "md";
    var media = props.avatar || props.swatch;
    var lead = media ? null : badgeIcon(props.iconLeading, "arrow-up");
    var trail = badgeIcon(props.iconTrailing, "arrow-right");
    var hasClose = typeof props.onRemove === "function";
    return h("span", { className: cx("aurora-badge", "aurora-badge--" + size, "aurora-badge--" + color,
        (lead || media) && "aurora-badge--lead", (trail || hasClose) && !media && "aurora-badge--trail", media && "aurora-badge--avatar", props.className) },
      props.avatar ? h("img", { className: "aurora-badge__avatar", src: props.avatar, alt: "" }) : props.swatch ? h("span", { className: "aurora-badge__avatar aurora-badge__swatch", style: { background: props.swatch }, "aria-hidden": true }) : null,
      lead ? h("span", { className: "aurora-badge__icon", "aria-hidden": true }, lead) : null,
      h("span", { className: "aurora-badge__label" }, props.children),
      trail && !hasClose ? h("span", { className: "aurora-badge__icon", "aria-hidden": true }, trail) : null,
      hasClose ? h("button", { type: "button", className: "aurora-badge__close", "aria-label": props.removeLabel || "Remove", onClick: props.onRemove }, Icon("x-close")) : null);
  }

  /* ---------- Checkbox, Radio (Aurora 4.0) ---------- */
  var controlSeq = 0;
  function useControlId(id) {
    var r = React.useRef(null);
    if (r.current === null) r.current = id || "aurora-control-" + (++controlSeq);
    return id || r.current;
  }
  var CHECK_MARKS = {
    sm: { check: "M10 3L4.5 8.5L2 6", minus: "M2.5 6H9.5", box: 12, stroke: 1.6667 },
    md: { check: "M11.6666 3.5L5.24992 9.91667L2.33325 7", minus: "M2.91675 7H11.0833", box: 14, stroke: 2 }
  };
  function controlProps(props, omit) {
    var rest = {};
    for (var k in props) if (omit.indexOf(k) < 0) rest[k] = props[k];
    return rest;
  }
  function ControlLabel(props, inputId, hintId) {
    if (!props.label && !props.hint) return null;
    return h("span", { className: "aurora-control__text" },
      props.label ? h("label", { className: "aurora-control__label", htmlFor: inputId }, props.label) : null,
      props.hint ? h("span", { className: "aurora-control__hint", id: hintId }, props.hint) : null);
  }
  function Checkbox(props) {
    var size = props.size === "md" ? "md" : "sm";
    var id = useControlId(props.id);
    var hintId = props.hint ? id + "-hint" : undefined;
    var ref = React.useRef(null);
    var ind = !!props.indeterminate;
    React.useEffect(function () { if (ref.current) ref.current.indeterminate = ind; }, [ind]);
    var m = CHECK_MARKS[size];
    var rest = controlProps(props, ["size", "indeterminate", "label", "hint", "className", "onChange", "id"]);
    var input = h("input", Object.assign({}, rest, { ref: ref, id: id, type: "checkbox", className: "aurora-check__input", "aria-describedby": hintId, "aria-checked": ind ? "mixed" : undefined,
      onChange: function (e) { if (props.onChange) props.onChange(e.target.checked, e); } }));
    var box = h("span", { className: "aurora-check__box", "aria-hidden": true },
      h("svg", { viewBox: "0 0 " + m.box + " " + m.box, fill: "none" },
        h("path", { className: "aurora-check__mark", d: ind ? m.minus : m.check, stroke: "currentColor", strokeWidth: m.stroke, strokeLinecap: "round", strokeLinejoin: "round" })));
    return h("span", { className: cx("aurora-control", "aurora-check", "aurora-control--" + size, ind && "is-indeterminate", props.disabled && "is-disabled", props.className) },
      h("span", { className: "aurora-control__hit" }, input, box), ControlLabel(props, id, hintId));
  }
  function Radio(props) {
    var size = props.size === "md" ? "md" : "sm";
    var id = useControlId(props.id);
    var hintId = props.hint ? id + "-hint" : undefined;
    var rest = controlProps(props, ["size", "label", "hint", "className", "onChange", "id"]);
    var input = h("input", Object.assign({}, rest, { id: id, type: "radio", className: "aurora-radio__input", "aria-describedby": hintId,
      onChange: function (e) { if (props.onChange) props.onChange(e.target.value, e); } }));
    return h("span", { className: cx("aurora-control", "aurora-radio", "aurora-control--" + size, props.disabled && "is-disabled", props.className) },
      h("span", { className: "aurora-control__hit" }, input, h("span", { className: "aurora-radio__box", "aria-hidden": true })), ControlLabel(props, id, hintId));
  }

  /* ---------- ContentDivider (Aurora 4.0) ---------- */
  function ContentDivider(props) {
    if (props.children == null || props.children === "") return h("div", { className: cx("aurora-divider", "aurora-divider--empty", props.className), role: "separator" }, h("span", { className: "aurora-divider__line" }));
    return h("div", { className: cx("aurora-divider", props.className), role: "separator" },
      h("span", { className: "aurora-divider__line" }), h("span", { className: "aurora-divider__text" }, props.children), h("span", { className: "aurora-divider__line" }));
  }

  /* ---------- Pagination, PaginationDots (Aurora 4.0) ---------- */
  function pageList(page, count) {
    if (count <= 7) { var all = []; for (var i = 1; i <= count; i++) all.push(i); return all; }
    if (page <= 3 || page >= count - 2) return [1, 2, 3, "gap", count - 2, count - 1, count];
    return [1, "gap", page - 1, page, page + 1, "gap2", count];
  }
  function Pagination(props) {
    var count = Math.max(1, props.pageCount || (props.total && props.pageSize ? Math.ceil(props.total / props.pageSize) : 1));
    var page = Math.min(Math.max(1, props.page || 1), count);
    var go = function (p) { if (props.onPageChange && p >= 1 && p <= count && p !== page) props.onPageChange(p); };
    var range = null;
    if (props.total != null && props.pageSize) {
      var start = props.total === 0 ? 0 : (page - 1) * props.pageSize + 1;
      range = start + "-" + Math.min(page * props.pageSize, props.total) + " of " + props.total;
    }
    var sizes = props.pageSizeOptions || [10, 25, 50];
    var sizeSelect = typeof props.onPageSizeChange === "function"
      ? h("span", { className: "aurora-pagination__size" },
          h("select", { className: "aurora-pagination__select", value: props.pageSize, "aria-label": "Items per page", onChange: function (e) { props.onPageSizeChange(Number(e.target.value)); } },
            sizes.map(function (n) { return h("option", { key: n, value: n }, "Show: " + n + " items"); })),
          h("span", { className: "aurora-pagination__chevron", "aria-hidden": true }, Icon("chevron-down")))
      : null;
    var group = h("div", { className: "aurora-pagination__group" },
      h("button", { type: "button", className: "aurora-pagination__btn aurora-pagination__btn--nav", disabled: page <= 1, onClick: function () { go(page - 1); } }, Icon("arrow-left"), h("span", null, props.previousLabel || "Previous")),
      pageList(page, count).map(function (p) {
        if (typeof p === "string") return h("span", { key: p, className: "aurora-pagination__btn aurora-pagination__btn--gap", "aria-hidden": true }, "...");
        return h("button", { key: p, type: "button", className: cx("aurora-pagination__btn", p === page && "is-current"), "aria-current": p === page ? "page" : undefined, "aria-label": "Page " + p, onClick: function () { go(p); } }, p);
      }),
      h("button", { type: "button", className: "aurora-pagination__btn aurora-pagination__btn--nav", disabled: page >= count, onClick: function () { go(page + 1); } }, h("span", null, props.nextLabel || "Next"), Icon("arrow-right")));
    var mobileText = range || ("Page " + page + " of " + count);
    return h("nav", { className: cx("aurora-pagination", (props.layout === "mobile" || props.layout === "desktop") && "aurora-pagination--" + props.layout, props.className), "aria-label": props.label || "Pagination" },
      h("div", { className: "aurora-pagination__desktop" },
        sizeSelect || h("span"),
        h("div", { className: "aurora-pagination__end" }, range ? h("span", { className: "aurora-pagination__range" }, range) : null, group)),
      h("div", { className: "aurora-pagination__mobile" },
        h(Button, { hierarchy: "secondary", size: "sm", iconOnly: Icon("arrow-left"), "aria-label": props.previousLabel || "Previous", disabled: page <= 1, onClick: function () { go(page - 1); } }),
        h("span", { className: "aurora-pagination__range aurora-pagination__range--mobile", "aria-live": "polite" }, mobileText),
        h(Button, { hierarchy: "secondary", size: "sm", iconOnly: Icon("arrow-right"), "aria-label": props.nextLabel || "Next", disabled: page >= count, onClick: function () { go(page + 1); } })));
  }
  function PaginationDots(props) {
    var count = props.count || 3;
    var cur = props.current || 0;
    var size = props.size === "lg" ? "lg" : "md";
    var dots = [];
    for (var i = 0; i < count; i++) (function (i) {
      dots.push(typeof props.onChange === "function"
        ? h("button", { key: i, type: "button", className: cx("aurora-dots__dot", i === cur && "is-current"), "aria-label": (props.itemLabel || "Slide") + " " + (i + 1), "aria-current": i === cur ? "true" : undefined, onClick: function () { props.onChange(i); } })
        : h("span", { key: i, className: cx("aurora-dots__dot", i === cur && "is-current") }));
    })(i);
    return h("div", { className: cx("aurora-dots", "aurora-dots--" + size, props.className), role: typeof props.onChange === "function" ? "group" : "img", "aria-label": typeof props.onChange === "function" ? (props.label || "Slides") : (props.itemLabel || "Slide") + " " + (cur + 1) + " of " + count }, dots);
  }

  /* ---------- Form fields: Input, Textarea, Select (Aurora 4.0) ---------- */
  function FieldLabel(props) {
    if (!props.label) return null;
    return h("label", { className: "aurora-field__label", htmlFor: props.htmlFor, id: props.id },
      props.label, props.required ? h("span", { className: "aurora-field__required", "aria-hidden": true }, "*") : null);
  }
  function FieldHint(props) {
    var text = props.error && typeof props.error !== "boolean" ? props.error : props.hint;
    if (!text && !props.trailing) return null;
    return h("div", { className: "aurora-field__foot" },
      text ? h("p", { className: cx("aurora-field__hint", props.error && typeof props.error !== "boolean" && "is-error"), id: props.id }, text) : h("span"),
      props.trailing || null);
  }
  function HelpTip(props) {
    if (!props.tooltip) return null;
    return h(Tooltip, { title: props.tooltip, placement: "top-end" },
      h("span", { className: "aurora-field__help", tabIndex: 0, role: "img", "aria-label": typeof props.tooltip === "string" ? props.tooltip : "Help" }, Icon("help-circle")));
  }
  function ErrorMark() { return h("span", { className: "aurora-field__error-icon", "aria-hidden": true }, Icon("alert-circle")); }
  function ClearButton(props) {
    return h("button", { type: "button", className: "aurora-field__clear", "aria-label": props.label || "Clear", onMouseDown: function (e) { e.preventDefault(); }, onClick: props.onClick }, Icon("x-close"));
  }
  function InlineSelect(props) {
    var cfg = props.config;
    return h("span", { className: cx("aurora-input__select", "aurora-input__select--" + props.side) },
      h("select", { value: cfg.value, disabled: props.disabled, "aria-label": cfg.label || (props.side === "leading" ? "Prefix" : "Unit"), onChange: function (e) { if (cfg.onChange) cfg.onChange(e.target.value); } },
        (cfg.options || []).map(function (o) { var v = typeof o === "object" ? o.value : o; return h("option", { key: v, value: v }, typeof o === "object" ? (o.label || v) : o); })),
      h("span", { className: "aurora-input__select-text", "aria-hidden": true }, cfg.value),
      h("span", { className: "aurora-input__chevron", "aria-hidden": true }, Icon("chevron-down")));
  }
  function FieldTag(props) {
    var t = props.tag;
    return h(Badge, { size: "md", color: "gray", avatar: t.avatar, swatch: !t.avatar ? t.color : undefined,
      onRemove: props.onRemove && !props.disabled ? function () { props.onRemove(t.id != null ? t.id : t.label); } : undefined,
      removeLabel: "Remove " + (typeof t.label === "string" ? t.label : "") }, t.label);
  }

  function Input(props) {
    var id = useControlId(props.id);
    var hintId = id + "-hint";
    var isControlled = props.value !== undefined;
    var st = React.useState(props.defaultValue || ""), inner = st[0], setInner = st[1];
    var value = isControlled ? props.value : inner;
    var inputRef = React.useRef(null);
    var error = props.error;
    var tags = props.tags || [];
    var tagsAbove = props.tagsPlacement === "above";
    function change(v, e) { if (!isControlled) setInner(v); if (props.onChange) props.onChange(v, e); }
    var rest = controlProps(props, ["label", "hint", "error", "required", "tooltip", "iconLeading", "leadingText", "leadingSelect", "trailingSelect", "prefix", "paymentIcon", "trailingButton", "tags", "tagsPlacement", "onRemoveTag", "onAddTag", "clearable", "className", "onChange", "value", "defaultValue", "id", "disabled"]);
    var input = h("input", Object.assign({ type: "text" }, rest, { ref: inputRef, id: id, className: "aurora-input__control", value: value, disabled: props.disabled, required: props.required,
      "aria-invalid": error ? true : undefined, "aria-describedby": (error && typeof error !== "boolean") || props.hint ? hintId : undefined,
      onChange: function (e) { change(e.target.value, e); },
      onKeyDown: function (e) {
        if (props.onAddTag && e.key === "Enter" && value.trim()) { e.preventDefault(); props.onAddTag(value.trim()); change("", e); }
        else if (props.onRemoveTag && e.key === "Backspace" && !value && tags.length && !tagsAbove) { var last = tags[tags.length - 1]; props.onRemoveTag(last.id != null ? last.id : last.label); }
        if (rest.onKeyDown) rest.onKeyDown(e);
      } }));
    var showClear = props.clearable && value && !props.disabled;
    var tail = [
      showClear ? h(ClearButton, { key: "clear", onClick: function (e) { change("", e); if (inputRef.current) inputRef.current.focus(); } }) : null,
      error ? h(ErrorMark, { key: "err" }) : h(HelpTip, { key: "help", tooltip: props.tooltip })
    ];
    var tagNodes = tags.map(function (t, i) { return h(FieldTag, { key: t.id != null ? t.id : i, tag: t, onRemove: props.onRemoveTag, disabled: props.disabled }); });
    var main = h("div", { className: "aurora-input__main", onMouseDown: function (e) { if (e.target === e.currentTarget && inputRef.current) { e.preventDefault(); inputRef.current.focus(); } } },
      props.paymentIcon ? h("span", { className: "aurora-input__payment" }, typeof props.paymentIcon === "string" ? h("img", { src: props.paymentIcon, alt: "" }) : props.paymentIcon) : null,
      props.iconLeading ? h("span", { className: "aurora-input__icon", "aria-hidden": true }, props.iconLeading) : null,
      props.prefix ? h("span", { className: "aurora-input__prefix", "aria-hidden": true }, props.prefix) : null,
      tags.length && !tagsAbove ? h("span", { className: "aurora-input__tags" }, tagNodes, input) : input,
      tail);
    var tb = props.trailingButton;
    var split = !!(props.leadingText || tb);
    var box = h("div", { className: cx("aurora-input", split && "aurora-input--split", tags.length && !tagsAbove && "aurora-input--tags", props.paymentIcon && "aurora-input--payment", error && "is-error", props.disabled && "is-disabled") },
      props.leadingSelect ? h(InlineSelect, { config: props.leadingSelect, side: "leading", disabled: props.disabled }) : null,
      props.leadingText ? h("span", { className: "aurora-input__addon" }, props.leadingText) : null,
      main,
      props.trailingSelect ? h(InlineSelect, { config: props.trailingSelect, side: "trailing", disabled: props.disabled }) : null,
      tb ? h("button", { type: "button", className: "aurora-input__button", disabled: props.disabled, onClick: tb.onClick }, tb.icon ? h("span", { className: "aurora-input__button-icon", "aria-hidden": true }, tb.icon) : null, h("span", null, tb.label)) : null);
    return h("div", { className: cx("aurora-field", props.className) },
      h(FieldLabel, { label: props.label, required: props.required, htmlFor: id }),
      tags.length && tagsAbove ? h("div", { className: "aurora-input__tags-above" }, tagNodes) : null,
      box,
      h(FieldHint, { hint: props.hint, error: error, id: hintId }));
  }

  var TEXTAREA_TOOLS = [["bold", "bold-01", "Bold"], ["italic", "italic-01", "Italic"], ["underline", "underline-01", "Underline"], ["strikethrough", "strikethrough-01", "Strikethrough"], ["link", "link-01", "Link"], ["bullets", "dotpoints-01", "Bulleted list"], ["numbers", "number-points", "Numbered list"], ["emoji", "face-smile", "Emoji"]];
  function Textarea(props) {
    var id = useControlId(props.id);
    var hintId = id + "-hint";
    var isControlled = props.value !== undefined;
    var st = React.useState(props.defaultValue || ""), inner = st[0], setInner = st[1];
    var value = isControlled ? props.value : inner;
    var error = props.error;
    var active = props.activeFormats || [];
    var rest = controlProps(props, ["label", "hint", "error", "required", "tooltip", "toolbar", "activeFormats", "onFormat", "showCount", "className", "onChange", "value", "defaultValue", "id", "rows", "disabled"]);
    var counter = props.maxLength && props.showCount !== false ? h("span", { className: "aurora-field__count", "aria-live": "polite" }, String(value.length) + "/" + props.maxLength) : null;
    return h("div", { className: cx("aurora-field", props.className) },
      h("div", { className: "aurora-field__label-row" }, h(FieldLabel, { label: props.label, required: props.required, htmlFor: id }), h(HelpTip, { tooltip: props.tooltip })),
      h("div", { className: cx("aurora-textarea", props.toolbar && "aurora-textarea--toolbar", error && "is-error", props.disabled && "is-disabled") },
        props.toolbar ? h("div", { className: "aurora-textarea__toolbar", role: "toolbar", "aria-label": "Formatting", "aria-controls": id },
          TEXTAREA_TOOLS.map(function (t) {
            var on = active.indexOf(t[0]) >= 0;
            return h("button", { key: t[0], type: "button", className: cx("aurora-textarea__tool", on && "is-active"), "aria-label": t[2], "aria-pressed": t[0] === "link" || t[0] === "emoji" ? undefined : on, disabled: props.disabled,
              onMouseDown: function (e) { e.preventDefault(); }, onClick: function () { if (props.onFormat) props.onFormat(t[0]); } }, Icon(t[1]));
          })) : null,
        h("textarea", Object.assign({}, rest, { id: id, className: "aurora-textarea__control", rows: props.rows || 4, value: value, disabled: props.disabled, required: props.required,
          "aria-invalid": error ? true : undefined, "aria-describedby": (error && typeof error !== "boolean") || props.hint ? hintId : undefined,
          onChange: function (e) { if (!isControlled) setInner(e.target.value); if (props.onChange) props.onChange(e.target.value, e); } }))),
      h(FieldHint, { hint: props.hint, error: error, id: hintId, trailing: counter }));
  }

  var selectSeq = 0;
  function optionText(o) { return typeof o.label === "string" ? o.label : String(o.value); }
  function Select(props) {
    var idRef = React.useRef(null);
    if (idRef.current === null) idRef.current = props.id || "aurora-select-" + (++selectSeq);
    var id = idRef.current;
    var options = props.options || [];
    var multiple = !!props.multiple;
    var searchable = !!props.searchable || multiple;
    var isControlled = props.value !== undefined;
    var st = React.useState(props.defaultValue !== undefined ? props.defaultValue : (multiple ? [] : null)), inner = st[0], setInner = st[1];
    var value = isControlled ? props.value : inner;
    var selectedValues = multiple ? (value || []) : (value == null ? [] : [value]);
    var o1 = React.useState(false), open = o1[0], setOpen = o1[1];
    var q1 = React.useState(""), query = q1[0], setQuery = q1[1];
    var a1 = React.useState(-1), activeIdx = a1[0], setActive = a1[1];
    var rootRef = React.useRef(null), inputRef = React.useRef(null), listRef = React.useRef(null);
    var filtered = searchable && query ? options.filter(function (o) { return optionText(o).toLowerCase().indexOf(query.toLowerCase()) >= 0 || (o.supportingText && String(o.supportingText).toLowerCase().indexOf(query.toLowerCase()) >= 0); }) : options;
    React.useEffect(function () {
      if (!open) return;
      function onDoc(e) { if (rootRef.current && !rootRef.current.contains(e.target)) { setOpen(false); setQuery(""); } }
      document.addEventListener("mousedown", onDoc);
      return function () { document.removeEventListener("mousedown", onDoc); };
    }, [open]);
    React.useEffect(function () {
      if (open && listRef.current && activeIdx >= 0) { var el = listRef.current.children[activeIdx]; if (el && el.scrollIntoView) el.scrollIntoView({ block: "nearest" }); }
    }, [activeIdx, open]);
    function commit(next) { if (!isControlled) setInner(next); if (props.onChange) props.onChange(next); }
    function choose(o) {
      if (!o || o.disabled) return;
      if (multiple) {
        var has = selectedValues.indexOf(o.value) >= 0;
        commit(has ? selectedValues.filter(function (v) { return v !== o.value; }) : selectedValues.concat([o.value]));
        setQuery(""); if (inputRef.current) inputRef.current.focus();
      } else { commit(o.value); setOpen(false); setQuery(""); }
    }
    function openMenu() { if (props.disabled) return; setOpen(true); var i = filtered.findIndex(function (o) { return selectedValues.indexOf(o.value) >= 0; }); setActive(i >= 0 ? i : 0); }
    function move(d) {
      if (!filtered.length) return;
      var i = activeIdx;
      for (var n = 0; n < filtered.length; n++) { i = (i + d + filtered.length) % filtered.length; if (!filtered[i].disabled) break; }
      setActive(i);
    }
    function onKeyDown(e) {
      if (props.disabled) return;
      if (e.key === "ArrowDown") { e.preventDefault(); if (!open) openMenu(); else move(1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); if (!open) openMenu(); else move(-1); }
      else if (e.key === "Home" && open) { e.preventDefault(); setActive(0); }
      else if (e.key === "End" && open) { e.preventDefault(); setActive(filtered.length - 1); }
      else if (e.key === "Enter" || (e.key === " " && !searchable)) { e.preventDefault(); if (!open) openMenu(); else choose(filtered[activeIdx]); }
      else if (e.key === "Escape" && open) { e.preventDefault(); setOpen(false); setQuery(""); }
      else if (e.key === "Tab") { setOpen(false); setQuery(""); }
      else if (e.key === "Backspace" && multiple && !query && selectedValues.length) { commit(selectedValues.slice(0, -1)); }
    }
    var current = !multiple ? options.find(function (o) { return o.value === value; }) : null;
    var hintId = id + "-hint", listId = id + "-list", labelId = id + "-label";
    var error = props.error;
    var activeId = open && activeIdx >= 0 && filtered[activeIdx] ? id + "-opt-" + activeIdx : undefined;
    function lead(o, inMenu) {
      if (!o) return null;
      if (o.avatar || o.initials) return h(Avatar, { size: "xs", src: o.avatar, initials: o.initials, className: "aurora-select__avatar" });
      if (o.icon) return h("span", { className: "aurora-select__icon", "aria-hidden": true }, o.icon);
      return null;
    }
    function body(o) {
      if (o.badge) return h(Badge, { color: o.badge, size: "md" }, o.label);
      return h(React.Fragment, null, h("span", { className: cx("aurora-select__text", o.emphasis && "is-medium") }, o.label), o.supportingText ? h("span", { className: "aurora-select__supporting" }, o.supportingText) : null);
    }
    var comboProps = { role: "combobox", "aria-expanded": open, "aria-controls": listId, "aria-haspopup": "listbox", "aria-activedescendant": activeId,
      "aria-labelledby": props.label ? labelId : undefined, "aria-label": props.label ? undefined : props["aria-label"], "aria-invalid": error ? true : undefined,
      "aria-describedby": (error && typeof error !== "boolean") || props.hint ? hintId : undefined, onKeyDown: onKeyDown };
    var chips = multiple ? selectedValues.map(function (v) {
      var o = options.find(function (x) { return x.value === v; }) || { value: v, label: String(v) };
      return h(Badge, { key: String(v), size: "md", color: "gray", avatar: o.avatar, onRemove: props.disabled ? undefined : function () { commit(selectedValues.filter(function (x) { return x !== v; })); }, removeLabel: "Remove " + optionText(o) }, o.label);
    }) : null;
    var display;
    if (searchable) {
      display = h(React.Fragment, null,
        props.icon !== false && (props.searchIcon !== false) ? h("span", { className: "aurora-select__icon", "aria-hidden": true }, Icon("search-lg")) : null,
        chips && chips.length ? h("span", { className: "aurora-select__chips" }, chips) : null,
        h("input", Object.assign({ ref: inputRef, id: id, type: "text", className: "aurora-select__search", autoComplete: "off", disabled: props.disabled,
          value: open || multiple ? query : (current ? optionText(current) : ""), placeholder: selectedValues.length && multiple ? "" : (props.placeholder || "Search"),
          onChange: function (e) { setQuery(e.target.value); if (!open) setOpen(true); setActive(0); }, onFocus: function () { if (!open) openMenu(); } }, comboProps)));
    } else {
      display = h(React.Fragment, null,
        current ? lead(current) : (props.icon ? h("span", { className: "aurora-select__icon", "aria-hidden": true }, props.icon) : null),
        current ? (current.badge ? h(Badge, { color: current.badge, size: "md" }, current.label) : h("span", { className: "aurora-select__value" }, h("span", { className: "aurora-select__text" }, current.label), current.supportingText ? h("span", { className: "aurora-select__supporting" }, current.supportingText) : null))
          : h("span", { className: "aurora-select__placeholder" }, props.placeholder || "Select"));
    }
    var trigger = searchable
      ? h("div", { className: cx("aurora-select__trigger", "aurora-input", open && "is-open", error && "is-error", props.disabled && "is-disabled"), onMouseDown: function (e) { if (e.target.tagName !== "INPUT" && !e.target.closest("button")) { e.preventDefault(); if (inputRef.current) inputRef.current.focus(); if (open) { setOpen(false); } else openMenu(); } } },
          display, h("span", { className: "aurora-select__chevron", "aria-hidden": true }, Icon("chevron-down")))
      : h("button", Object.assign({ type: "button", id: id, className: cx("aurora-select__trigger", "aurora-input", open && "is-open", error && "is-error", props.disabled && "is-disabled"), disabled: props.disabled,
          onClick: function () { if (open) setOpen(false); else openMenu(); } }, comboProps),
          display, h("span", { className: "aurora-select__chevron", "aria-hidden": true }, Icon("chevron-down")));
    var menu = open ? h("div", { className: "aurora-select__menu" },
      h("ul", { ref: listRef, id: listId, role: "listbox", "aria-multiselectable": multiple || undefined, "aria-labelledby": props.label ? labelId : undefined, className: "aurora-select__list" },
        filtered.length ? filtered.map(function (o, i) {
          var sel = selectedValues.indexOf(o.value) >= 0;
          return h("li", { key: String(o.value), id: id + "-opt-" + i, role: "option", "aria-selected": sel, "aria-disabled": o.disabled || undefined,
              className: cx("aurora-select__option", sel && "is-selected", i === activeIdx && "is-active", o.disabled && "is-disabled"),
              onMouseDown: function (e) { e.preventDefault(); }, onMouseEnter: function () { if (!o.disabled) setActive(i); }, onClick: function () { choose(o); } },
            h("span", { className: "aurora-select__option-inner" },
              lead(o, true), h("span", { className: "aurora-select__option-body" }, body(o)),
              sel ? h("span", { className: "aurora-select__check", "aria-hidden": true }, Icon("check")) : null));
        }) : h("li", { className: "aurora-select__empty", role: "presentation" }, props.emptyText || "No results"))) : null;
    return h("div", { ref: rootRef, className: cx("aurora-field", "aurora-select", props.className) },
      props.label ? h("span", { className: "aurora-field__label", id: labelId, onClick: function () { if (inputRef.current) inputRef.current.focus(); } }, props.label, props.required ? h("span", { className: "aurora-field__required", "aria-hidden": true }, "*") : null) : null,
      h("div", { className: "aurora-select__wrap" }, trigger, menu),
      h(FieldHint, { hint: props.hint, error: error, id: hintId }));
  }

  /* ---------- ProgressBar, Slider, Tabs, Toggle (Aurora 4.0) ---------- */
  function clampPct(v, min, max) { return max === min ? 0 : Math.min(100, Math.max(0, ((v - min) / (max - min)) * 100)); }
  function ProgressBar(props) {
    var max = props.max != null ? props.max : 100;
    var value = Math.min(max, Math.max(0, props.value || 0));
    var pct = clampPct(value, 0, max);
    var text = props.formatLabel ? props.formatLabel(value, max) : Math.round(pct) + "%";
    return h("div", { className: cx("aurora-progress", props.className) },
      h("div", { className: "aurora-progress__track", role: "progressbar", "aria-valuemin": 0, "aria-valuemax": max, "aria-valuenow": value, "aria-valuetext": text, "aria-label": props["aria-label"] || props.label || "Progress" },
        h("span", { className: "aurora-progress__fill", style: { width: pct + "%" } })),
      props.showLabel === false ? null : h("span", { className: "aurora-progress__label", "aria-hidden": true }, text));
  }

  function Slider(props) {
    var min = props.min != null ? props.min : 0, max = props.max != null ? props.max : 100;
    var isControlled = props.value !== undefined;
    var st = React.useState(props.defaultValue != null ? props.defaultValue : min), inner = st[0], setInner = st[1];
    var value = isControlled ? props.value : inner;
    var pct = clampPct(value, min, max);
    var text = props.formatValue ? props.formatValue(value) : Math.round(pct) + "%";
    var rest = controlProps(props, ["min", "max", "value", "defaultValue", "onChange", "formatValue", "showValue", "className", "label"]);
    return h("div", { className: cx("aurora-slider", props.disabled && "is-disabled", props.className), style: { "--aurora-slider-pct": pct + "%" } },
      h("input", Object.assign({ type: "range", "aria-label": props.label || props["aria-label"] }, rest, { className: "aurora-slider__input", min: min, max: max, value: value, "aria-valuetext": text,
        onChange: function (e) { var v = Number(e.target.value); if (!isControlled) setInner(v); if (props.onChange) props.onChange(v, e); } })),
      props.showValue === false ? null : h("span", { className: "aurora-slider__value", "aria-hidden": true }, text));
  }

  function Tabs(props) {
    var items = props.items || [];
    var type = props.type === "underline" ? "underline" : "button";
    var isControlled = props.value !== undefined;
    var st = React.useState(props.defaultValue != null ? props.defaultValue : (items[0] && items[0].id)), inner = st[0], setInner = st[1];
    var value = isControlled ? props.value : inner;
    var refs = React.useRef([]);
    function pick(id) { if (!isControlled) setInner(id); if (props.onChange) props.onChange(id); }
    function onKey(e, i) {
      var n = items.length, j = -1;
      if (e.key === "ArrowRight") j = (i + 1) % n; else if (e.key === "ArrowLeft") j = (i - 1 + n) % n; else if (e.key === "Home") j = 0; else if (e.key === "End") j = n - 1;
      if (j < 0) return;
      e.preventDefault(); var guard = 0;
      while (items[j].disabled && guard++ < n) j = e.key === "ArrowLeft" || e.key === "End" ? (j - 1 + n) % n : (j + 1) % n;
      pick(items[j].id); if (refs.current[j]) refs.current[j].focus();
    }
    var list = h("div", { role: "tablist", "aria-label": props.label, className: cx("aurora-tabs__list", "aurora-tabs__list--" + type, props.fullWidth && "is-full") },
      items.map(function (it, i) {
        var cur = it.id === value;
        return h("button", { key: it.id, ref: function (el) { refs.current[i] = el; }, type: "button", role: "tab", id: props.idPrefix ? props.idPrefix + "-tab-" + it.id : undefined,
            "aria-selected": cur, "aria-controls": it.panelId, tabIndex: cur ? 0 : -1, disabled: it.disabled,
            className: cx("aurora-tabs__tab", cur && "is-current"), onClick: function () { pick(it.id); }, onKeyDown: function (e) { onKey(e, i); } },
          h("span", { className: "aurora-tabs__label" }, it.label),
          it.badge != null ? h(Badge, { size: "sm", color: "gray" }, it.badge) : null);
      }));
    var mobile = props.mobileSelect === false ? null : h("div", { className: "aurora-tabs__mobile" },
      h(Select, { "aria-label": props.label || "Section", options: items.map(function (it) { return { value: it.id, label: it.label, disabled: it.disabled }; }), value: value, onChange: pick }));
    return h("div", { className: cx("aurora-tabs", props.layout === "mobile" && "aurora-tabs--mobile", props.layout === "desktop" && "aurora-tabs--desktop", props.className) }, list, mobile);
  }

  function Toggle(props) {
    var size = props.size === "md" ? "md" : "sm";
    var id = useControlId(props.id);
    var hintId = props.hint ? id + "-hint" : undefined;
    var isControlled = props.checked !== undefined;
    var st = React.useState(!!props.defaultChecked), inner = st[0], setInner = st[1];
    var on = isControlled ? !!props.checked : inner;
    var rest = controlProps(props, ["size", "label", "hint", "className", "onChange", "id", "checked", "defaultChecked"]);
    var sw = h("button", Object.assign({}, rest, { type: "button", id: id, role: "switch", "aria-checked": on, "aria-describedby": hintId, className: "aurora-toggle__switch",
      onClick: function (e) { if (!isControlled) setInner(!on); if (props.onChange) props.onChange(!on, e); } }), h("span", { className: "aurora-toggle__knob", "aria-hidden": true }));
    return h("span", { className: cx("aurora-control", "aurora-toggle", "aurora-control--" + size, on && "is-on", props.disabled && "is-disabled", props.className) },
      sw, ControlLabel(props, id, hintId));
  }

  /* ---------- Organisms: LoadingIndicator, Modal, MetricItem ---------- */
  Object.assign(ICONS, {
    "save-01": "M7 3V6.4C7 6.96 7 7.24 7.109 7.454C7.205 7.642 7.358 7.795 7.546 7.891C7.76 8 8.04 8 8.6 8H15.4C15.96 8 16.24 8 16.454 7.891C16.642 7.795 16.795 7.642 16.891 7.454C17 7.24 17 6.96 17 6.4V4M17 21V14.6C17 14.04 17 13.76 16.891 13.546C16.795 13.358 16.642 13.205 16.454 13.109C16.24 13 15.96 13 15.4 13H8.6C8.04 13 7.76 13 7.546 13.109C7.358 13.205 7.205 13.358 7.109 13.546C7 13.76 7 14.04 7 14.6V21M21 9.325V16.2C21 17.88 21 18.72 20.673 19.362C20.385 19.927 19.927 20.385 19.362 20.673C18.72 21 17.88 21 16.2 21H7.8C6.12 21 5.28 21 4.638 20.673C4.074 20.385 3.615 19.927 3.327 19.362C3 18.72 3 17.88 3 16.2V7.8C3 6.12 3 5.28 3.327 4.638C3.615 4.074 4.074 3.615 4.638 3.327C5.28 3 6.12 3 7.8 3H14.675C15.164 3 15.408 3 15.639 3.055C15.843 3.104 16.038 3.185 16.217 3.295C16.418 3.418 16.591 3.591 16.937 3.937L20.063 7.063C20.409 7.409 20.582 7.582 20.705 7.783C20.815 7.962 20.896 8.157 20.945 8.362C21 8.592 21 8.836 21 9.325Z",
    "trash-01": "M16 6V5.2C16 4.08 16 3.52 15.782 3.092C15.59 2.716 15.284 2.41 14.908 2.218C14.48 2 13.92 2 12.8 2H11.2C10.08 2 9.52 2 9.092 2.218C8.716 2.41 8.41 2.716 8.218 3.092C8 3.52 8 4.08 8 5.2V6M3 6H21M19 6V17.2C19 18.88 19 19.72 18.673 20.362C18.385 20.927 17.927 21.385 17.362 21.673C16.72 22 15.88 22 14.2 22H9.8C8.12 22 7.28 22 6.638 21.673C6.074 21.385 5.615 20.927 5.327 20.362C5 19.72 5 18.88 5 17.2V6",
    "flag-05": "M14.091 6.722H20.045C20.517 6.722 20.753 6.722 20.891 6.821C21.012 6.908 21.09 7.041 21.108 7.189C21.127 7.358 21.013 7.564 20.783 7.977L19.362 10.534C19.279 10.684 19.238 10.759 19.221 10.838C19.207 10.908 19.207 10.981 19.221 11.051C19.238 11.13 19.279 11.205 19.362 11.355L20.783 13.912C21.013 14.325 21.127 14.531 21.108 14.7C21.09 14.848 21.012 14.981 20.891 15.067C20.753 15.167 20.517 15.167 20.045 15.167H12.614C12.022 15.167 11.727 15.167 11.501 15.052C11.302 14.95 11.141 14.789 11.04 14.59C10.925 14.364 10.925 14.069 10.925 13.478V10.944M7.23 21.5L3.008 4.611M4.591 10.944H12.403C12.994 10.944 13.289 10.944 13.515 10.829C13.714 10.728 13.875 10.567 13.976 10.368C14.091 10.142 14.091 9.847 14.091 9.256V4.189C14.091 3.598 14.091 3.302 13.976 3.076C13.875 2.878 13.714 2.716 13.515 2.615C13.289 2.5 12.994 2.5 12.403 2.5H4.643C3.906 2.5 3.537 2.5 3.285 2.653C3.064 2.787 2.9 2.997 2.824 3.244C2.737 3.526 2.826 3.883 3.005 4.599L4.591 10.944Z",
    "trend-up-01": "M22 7L14.131 14.869C13.735 15.265 13.537 15.463 13.309 15.537C13.108 15.602 12.892 15.602 12.691 15.537C12.463 15.463 12.265 15.265 11.869 14.869L9.131 12.131C8.735 11.735 8.537 11.537 8.309 11.463C8.108 11.398 7.892 11.398 7.691 11.463C7.463 11.537 7.265 11.735 6.869 12.131L2 17M22 7H15M22 7V14",
    "trend-down-01": "M22 17L14.131 9.131C13.735 8.735 13.537 8.537 13.309 8.463C13.108 8.398 12.892 8.398 12.691 8.463C12.463 8.537 12.265 8.735 11.869 9.131L9.131 11.869C8.735 12.265 8.537 12.463 8.309 12.537C8.108 12.602 7.892 12.602 7.691 12.537C7.463 12.463 7.265 12.265 6.869 11.869L2 7M22 17H15M22 17V10",
    "arrow-down": "M12 5V19M12 19L19 12M12 19L5 12"
  });

  var SPINNER = { sm: [32, 4], md: [48, 6], lg: [56, 7], xl: [64, 8] };
  function LoadingIndicator(props) {
    var size = SPINNER[props.size] ? props.size : "md";
    var px = SPINNER[size][0], sw = SPINNER[size][1], r = (px - sw) / 2, c = 2 * Math.PI * r;
    var label = props.label === undefined ? "Loading..." : props.label;
    return h("div", { className: cx("aurora-loading", "aurora-loading--" + size, props.className), role: "status", "aria-live": "polite" },
      h("svg", { className: "aurora-loading__spinner", width: px, height: px, viewBox: "0 0 " + px + " " + px, fill: "none", "aria-hidden": true },
        h("circle", { className: "aurora-loading__track", cx: px / 2, cy: px / 2, r: r, strokeWidth: sw }),
        h("circle", { className: "aurora-loading__arc", cx: px / 2, cy: px / 2, r: r, strokeWidth: sw, strokeLinecap: "round", strokeDasharray: (c * 0.25).toFixed(2) + " " + c.toFixed(2) })),
      label ? h("p", { className: "aurora-loading__label" }, label) : h("span", { className: "aurora-sr-only" }, props.srLabel || "Loading"),
      props.supportingText ? h("p", { className: "aurora-loading__supporting" }, props.supportingText) : null);
  }

  var MODAL_TYPES = { success: "check-circle", warning: "save-01", destructive: "trash-01", neutral: "flag-05" };
  var FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
  var modalCount = 0;

  function Modal(props) {
    var idRef = React.useRef(null);
    if (!idRef.current) idRef.current = "aurora-modal-" + Math.random().toString(36).slice(2, 8);
    var id = idRef.current;
    var panelRef = React.useRef(null);
    var open = props.open !== false;
    var close = function () { if (props.onClose) props.onClose(); };
    React.useEffect(function () {
      if (!open || props.inline) return;
      var prev = document.activeElement;
      var panel = panelRef.current;
      var pick = function (sel) { var el = panel.querySelector(sel); return el && el.querySelector(FOCUSABLE); };
      var first = panel && (panel.querySelector("[data-autofocus]") || pick(".aurora-modal__content") || pick(".aurora-modal__actions") || panel);
      if (first) first.focus({ preventScroll: true });
      modalCount++;
      var body = document.body, prevOverflow = body.style.overflow;
      body.style.overflow = "hidden";
      return function () {
        modalCount--;
        if (!modalCount) body.style.overflow = prevOverflow;
        if (prev && prev.focus) prev.focus({ preventScroll: true });
      };
    }, [open]);
    if (!open) return null;
    var onKeyDown = function (e) {
      if (props.inline) return;
      if (e.key === "Escape" && props.dismissible !== false) { e.stopPropagation(); close(); return; }
      if (e.key !== "Tab") return;
      var els = Array.prototype.filter.call(panelRef.current.querySelectorAll(FOCUSABLE), function (el) { return el.offsetParent !== null; });
      if (!els.length) { e.preventDefault(); return; }
      var a = els[0], z = els[els.length - 1];
      if (e.shiftKey && (document.activeElement === a || document.activeElement === panelRef.current)) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    };
    var type = MODAL_TYPES[props.type] ? props.type : "neutral";
    var icon = props.icon === false ? null : h("span", { className: cx("aurora-modal__icon", "aurora-modal__icon--" + type), "aria-hidden": true }, props.icon || Icon(MODAL_TYPES[type]));
    var actions = props.actions;
    if (!actions && (props.primaryLabel || props.secondaryLabel)) {
      actions = h(ModalActions, { primaryLabel: props.primaryLabel, onPrimary: props.onPrimary, secondaryLabel: props.secondaryLabel, onSecondary: props.onSecondary || close,
        destructive: type === "destructive" || props.destructive, primaryDisabled: props.primaryDisabled, checkboxLabel: props.checkboxLabel, checked: props.checked, onCheckedChange: props.onCheckedChange, layout: props.layout });
    }
    var panel = h("div", { ref: panelRef, className: cx("aurora-modal", props.divider && "aurora-modal--divider", props.className), role: props.inline ? undefined : (type === "destructive" ? "alertdialog" : "dialog"),
        "aria-modal": props.inline ? undefined : true, "aria-labelledby": props.title ? id + "-title" : undefined, "aria-describedby": props.description ? id + "-desc" : undefined,
        "aria-label": props.title ? undefined : props["aria-label"], tabIndex: -1, onKeyDown: onKeyDown, style: props.width ? { width: props.width } : undefined },
      h("div", { className: "aurora-modal__header" },
        icon,
        h("div", { className: "aurora-modal__text" },
          props.title ? h("h2", { className: "aurora-modal__title", id: id + "-title" }, props.title) : null,
          props.description ? h("p", { className: "aurora-modal__description", id: id + "-desc" }, props.description) : null)),
      props.onClose && props.dismissible !== false ? h("button", { type: "button", className: "aurora-modal__close", "aria-label": props.closeLabel || "Close", onClick: close }, Icon("x-close")) : null,
      props.children ? h("div", { className: "aurora-modal__content" }, props.children) : null,
      actions || null);
    if (props.inline) return panel;
    return h("div", { className: "aurora-modal-overlay", onMouseDown: function (e) { if (e.target === e.currentTarget && props.dismissible !== false && props.closeOnOverlay !== false) close(); } }, panel);
  }

  function ModalActions(props) {
    var layout = props.layout === "right" ? "right" : "fill";
    var hasCheck = !!props.checkboxLabel;
    var buttons = h("div", { className: "aurora-modal__buttons" },
      props.secondaryLabel ? h(Button, { hierarchy: "secondary", size: "lg", onClick: props.onSecondary }, props.secondaryLabel) : null,
      props.primaryLabel ? h(Button, { hierarchy: "primary", size: "lg", destructive: !!props.destructive, disabled: props.primaryDisabled, onClick: props.onPrimary }, props.primaryLabel) : null);
    return h("div", { className: cx("aurora-modal__actions", "aurora-modal__actions--" + (hasCheck ? "right" : layout), hasCheck && "has-checkbox") },
      hasCheck ? h(Checkbox, { size: "sm", label: props.checkboxLabel, checked: props.checked, onChange: props.onCheckedChange, className: "aurora-modal__checkbox" }) : null,
      buttons);
  }

  function MetricItem(props) {
    var trend = props.trend === "down" ? "down" : props.trend === "neutral" ? "neutral" : "up";
    var badgeColor = props.changeColor || (trend === "down" ? "error" : trend === "neutral" ? "gray" : "success");
    var badge = props.change != null ? h(Badge, { size: "md", color: badgeColor, iconLeading: trend === "neutral" ? undefined : Icon(trend === "down" ? "arrow-down" : "arrow-up") }, props.change) : null;
    var icon = props.icon === true ? Icon("trend-up-01") : props.icon;
    return h("div", { className: cx("aurora-metric", icon && "aurora-metric--icon", props.className) },
      icon ? h("span", { className: cx("aurora-metric__icon", "aurora-metric__icon--" + (props.iconColor || "success")), "aria-hidden": true }, icon) : null,
      h("div", { className: "aurora-metric__body" },
        h("p", { className: "aurora-metric__label" }, props.label),
        h("div", { className: "aurora-metric__row" },
          h("p", { className: "aurora-metric__value" }, props.value),
          badge ? h("span", { className: "aurora-metric__badge" }, badge) : null),
        props.children || null));
  }

  /* ---------- Application navigation: AccountMenu, NotificationsPanel ---------- */
  Object.assign(ICONS, {
    "credit-card-01": "M22 10H2M11 15H6M2 8.2V15.8C2 16.92 2 17.48 2.218 17.908C2.41 18.284 2.716 18.59 3.092 18.782C3.52 19 4.08 19 5.2 19H18.8C19.92 19 20.48 19 20.908 18.782C21.284 18.59 21.59 18.284 21.782 17.908C22 17.48 22 16.92 22 15.8V8.2C22 7.08 22 6.52 21.782 6.092C21.59 5.716 21.284 5.41 20.908 5.218C20.48 5 19.92 5 18.8 5H5.2C4.08 5 3.52 5 3.092 5.218C2.716 5.41 2.41 5.716 2.218 6.092C2 6.52 2 7.08 2 8.2Z",
    "clipboard-check": "M16 4C16.93 4 17.395 4 17.777 4.102C18.812 4.38 19.62 5.188 19.898 6.224C20 6.605 20 7.07 20 8V17.2C20 18.88 20 19.72 19.673 20.362C19.385 20.927 18.927 21.385 18.362 21.673C17.72 22 16.88 22 15.2 22H8.8C7.12 22 6.28 22 5.638 21.673C5.074 21.385 4.615 20.927 4.327 20.362C4 19.72 4 18.88 4 17.2V8C4 7.07 4 6.605 4.102 6.224C4.38 5.188 5.188 4.38 6.224 4.102C6.605 4 7.07 4 8 4M9 15L11 17L15.5 12.5M9.6 6H14.4C14.96 6 15.24 6 15.454 5.891C15.642 5.795 15.795 5.642 15.891 5.454C16 5.24 16 4.96 16 4.4V3.6C16 3.04 16 2.76 15.891 2.546C15.795 2.358 15.642 2.205 15.454 2.109C15.24 2 14.96 2 14.4 2H9.6C9.04 2 8.76 2 8.546 2.109C8.358 2.205 8.205 2.358 8.109 2.546C8 2.76 8 3.04 8 3.6V4.4C8 4.96 8 5.24 8.109 5.454C8.205 5.642 8.358 5.795 8.546 5.891C8.76 6 9.04 6 9.6 6Z",
    "log-out-01": "M16 17L21 12M21 12L16 7M21 12H9M9 3H7.8C6.12 3 5.28 3 4.638 3.327C4.074 3.615 3.615 4.074 3.327 4.638C3 5.28 3 6.12 3 7.8V16.2C3 17.88 3 18.72 3.327 19.362C3.615 19.927 4.074 20.385 4.638 20.673C5.28 21 6.12 21 7.8 21H9",
    "eye": "M2.42 12.713C2.284 12.498 2.216 12.39 2.178 12.223C2.149 12.099 2.149 11.902 2.178 11.777C2.216 11.61 2.284 11.503 2.42 11.287C3.546 9.505 6.895 5 12 5C17.105 5 20.455 9.505 21.581 11.287C21.717 11.503 21.785 11.61 21.823 11.777C21.852 11.902 21.852 12.099 21.823 12.223C21.785 12.39 21.717 12.498 21.581 12.713C20.455 14.495 17.105 19 12 19C6.895 19 3.546 14.495 2.42 12.713ZM12 15C13.657 15 15 13.657 15 12C15 10.343 13.657 9 12 9C10.343 9 9 10.343 9 12C9 13.657 10.343 15 12 15Z",
    "calendar": "M21 10H3M16 2V6M8 2V6M7.8 22H16.2C17.88 22 18.72 22 19.362 21.673C19.927 21.385 20.385 20.927 20.673 20.362C21 19.72 21 18.88 21 17.2V8.8C21 7.12 21 6.28 20.673 5.638C20.385 5.074 19.927 4.615 19.362 4.327C18.72 4 17.88 4 16.2 4H7.8C6.12 4 5.28 4 4.638 4.327C4.074 4.615 3.615 5.074 3.327 5.638C3 6.28 3 7.12 3 8.8V17.2C3 18.88 3 19.72 3.327 20.362C3.615 20.927 4.074 21.385 4.638 21.673C5.28 22 6.12 22 7.8 22Z",
    "upload-cloud-02": "M8 16L12 12M12 12L16 16M12 12V21M20 16.743C21.221 15.734 22 14.208 22 12.5C22 9.462 19.538 7 16.5 7C16.282 7 16.077 6.886 15.966 6.698C14.662 4.485 12.254 3 9.5 3C5.358 3 2 6.358 2 10.5C2 12.566 2.835 14.437 4.187 15.794",
    "link-04": "M9 17H7C4.239 17 2 14.761 2 12C2 9.239 4.239 7 7 7H9M15 17H17C19.761 17 22 14.761 22 12C22 9.239 19.761 7 17 7H15M7 12H17",
    "download-01": "M21 15V16.2C21 17.88 21 18.72 20.673 19.362C20.385 19.927 19.927 20.385 19.362 20.673C18.72 21 17.88 21 16.2 21H7.8C6.12 21 5.28 21 4.638 20.673C4.074 20.385 3.615 19.927 3.327 19.362C3 18.72 3 17.88 3 16.2V15M17 10L12 15M12 15L7 10M12 15V3"
  });
  function MIcon(name) { return ICONS[name] ? Icon(name) : NavIcon(name, 16); }

  var MENU_ITEMS = [
    { id: "profile", label: "Profile", icon: "user-01" },
    { id: "billing", label: "Billing", icon: "credit-card-01", owner: true },
    { id: "notification-settings", label: "Notifications Settings", icon: "settings" },
    { divider: true },
    { id: "suggestion", label: "Make a Suggestion", icon: "clipboard-check" },
    { divider: true },
    { id: "dark-mode", label: "Dark mode", toggle: true },
    { divider: true },
    { id: "sign-out", label: "Sign Out", icon: "log-out-01" }
  ];

  function menuKeys(e) {
    var items = Array.prototype.slice.call(e.currentTarget.querySelectorAll('[role^="menuitem"]:not([aria-disabled="true"])'));
    var i = items.indexOf(document.activeElement), n = null;
    if (e.key === "ArrowDown") n = items[(i + 1) % items.length];
    else if (e.key === "ArrowUp") n = items[(i - 1 + items.length) % items.length];
    else if (e.key === "Home") n = items[0];
    else if (e.key === "End") n = items[items.length - 1];
    if (n) { e.preventDefault(); n.focus(); }
  }

  function AccountMenu(props) {
    var ref = React.useRef(null);
    var role = props.role || "customer-owner";
    var showBilling = props.showBilling != null ? props.showBilling : role === "customer-owner";
    var accounts = props.accounts || [];
    React.useEffect(function () {
      if (!props.autoFocus || !ref.current) return;
      var f = ref.current.querySelector('[role^="menuitem"]'); if (f) f.focus({ preventScroll: true });
    }, []);
    var rows = [];
    if (accounts.length > 1) {
      accounts.forEach(function (a) {
        var cur = a.id === props.currentAccountId;
        rows.push(h("button", { key: "a" + a.id, type: "button", role: "menuitemradio", "aria-checked": cur, className: cx("aurora-menu__item", "aurora-menu__account", cur && "is-current"),
            onClick: function () { if (!cur && props.onAccountChange) props.onAccountChange(a.id); } },
          cur ? h("span", { className: "aurora-menu__icon" }, Icon("eye")) : null,
          h("span", { className: "aurora-menu__text" },
            h("span", { className: "aurora-menu__label" }, a.name),
            a.company || a.plan ? h("span", { className: "aurora-menu__sub" }, [a.company, a.plan].filter(Boolean).join("  -  ")) : null)));
      });
      rows.push(h("div", { key: "ad", className: "aurora-menu__divider", role: "separator" }));
    }
    (props.items || MENU_ITEMS).forEach(function (it, i) {
      if (it.divider) { rows.push(h("div", { key: "d" + i, className: "aurora-menu__divider", role: "separator" })); return; }
      if (it.owner && !showBilling) return;
      if (it.toggle) {
        var on = !!props.darkMode;
        rows.push(h("button", { key: it.id, type: "button", role: "menuitemcheckbox", "aria-checked": on, className: "aurora-menu__item",
            onClick: function () { if (props.onDarkModeChange) props.onDarkModeChange(!on); } },
          h("span", { className: cx("aurora-toggle aurora-control--sm", on && "is-on"), "aria-hidden": true },
            h("span", { className: "aurora-toggle__switch" }, h("span", { className: "aurora-toggle__knob" }))),
          h("span", { className: "aurora-menu__text" }, h("span", { className: "aurora-menu__label" }, it.label))));
        return;
      }
      rows.push(h("button", { key: it.id, type: "button", role: "menuitem", disabled: it.disabled, "aria-disabled": it.disabled || undefined, className: "aurora-menu__item",
          onClick: function (e) { if (props.onSelect) props.onSelect(it.id, e); } },
        it.icon ? h("span", { className: "aurora-menu__icon" }, typeof it.icon === "string" ? MIcon(it.icon) : it.icon) : null,
        h("span", { className: "aurora-menu__text" }, h("span", { className: "aurora-menu__label" }, it.label))));
    });
    return h("div", { ref: ref, role: "menu", "aria-label": props.label || "Account", className: cx("aurora-menu", props.className), onKeyDown: menuKeys }, rows);
  }

  var NOTIF_TABS = [{ id: "mentions", label: "Mentions" }, { id: "updates", label: "Request updates" }];
  function NotificationsPanel(props) {
    var tabs = props.tabs || NOTIF_TABS;
    var ts = React.useState(props.defaultTab || tabs[0].id), tabInner = ts[0], setTabInner = ts[1];
    var tab = props.tab || tabInner;
    var idRef = React.useRef(null);
    if (!idRef.current) idRef.current = "aurora-notif-" + Math.random().toString(36).slice(2, 8);
    var id = idRef.current;
    var setTab = function (t) { if (!props.tab) setTabInner(t); if (props.onTabChange) props.onTabChange(t); };
    var items = Array.isArray(props.items) ? props.items : ((props.items || {})[tab] || []);
    var onTabKey = function (e) {
      var i = tabs.findIndex(function (t) { return t.id === tab; }), n = -1;
      if (e.key === "ArrowRight") n = (i + 1) % tabs.length; else if (e.key === "ArrowLeft") n = (i - 1 + tabs.length) % tabs.length;
      if (n < 0) return;
      e.preventDefault(); setTab(tabs[n].id);
      var el = document.getElementById(id + "-t-" + tabs[n].id); if (el) el.focus();
    };
    return h("div", { role: "dialog", "aria-labelledby": id + "-title", className: cx("aurora-notif", props.className) },
      h("div", { className: "aurora-notif__head" },
        h("div", { className: "aurora-notif__title-row" },
          h("h2", { className: "aurora-notif__title", id: id + "-title" }, props.title || "Notifications"),
          props.onClose ? h("button", { type: "button", className: "aurora-notif__close", "aria-label": "Close notifications", onClick: props.onClose }, Icon("x-close")) : null),
        props.onViewAll || props.onMarkAllRead ? h("div", { className: "aurora-notif__actions" },
          props.onViewAll ? h(Button, { hierarchy: "link", size: "sm", onClick: props.onViewAll }, props.viewAllLabel || "View all") : h("span"),
          props.onMarkAllRead ? h(Button, { hierarchy: "link-color", size: "sm", onClick: props.onMarkAllRead }, props.markAllReadLabel || "Mark as read") : null) : null,
        h("div", { className: "aurora-notif__tabs", role: "tablist", "aria-label": "Notification type", onKeyDown: onTabKey },
          tabs.map(function (t) {
            var cur = t.id === tab;
            return h("button", { key: t.id, id: id + "-t-" + t.id, type: "button", role: "tab", "aria-selected": cur, "aria-controls": id + "-panel", tabIndex: cur ? 0 : -1,
              className: cx("aurora-notif__tab", cur && "is-current"), onClick: function () { setTab(t.id); } }, t.label);
          }))),
      h("div", { className: "aurora-notif__body", id: id + "-panel", role: "tabpanel", "aria-labelledby": id + "-t-" + tab, style: props.maxHeight ? { maxHeight: props.maxHeight } : undefined },
        items.length ? h("ul", { className: "aurora-notif__list" }, items.map(function (it) {
          var inner = [
            h("span", { key: "a", className: "aurora-notif__avatar" }, it.avatar ? h("img", { src: it.avatar, alt: "" }) : (it.initials || "")),
            h("span", { key: "t", className: "aurora-notif__text" },
              h("span", { className: "aurora-notif__meta" }, h("span", { className: "aurora-notif__name" }, it.name), it.time ? h("span", { className: "aurora-notif__time" }, it.time) : null),
              h("span", { className: "aurora-notif__message" }, it.message)),
            it.unread ? h("span", { key: "u", className: "aurora-notif__dot" }, h("span", { className: "aurora-sr-only" }, "Unread")) : null];
          return h("li", { key: it.id, className: cx("aurora-notif__item", it.unread && "is-unread") },
            props.onItemClick ? h("button", { type: "button", className: "aurora-notif__row", onClick: function () { props.onItemClick(it); } }, inner) : h("div", { className: "aurora-notif__row" }, inner));
        })) : h("p", { className: "aurora-notif__empty" }, props.emptyText || "You're all caught up.")));
  }

  /* ---------- DatePicker ---------- */
  function dOnly(d) { return d ? new Date(d.getFullYear(), d.getMonth(), d.getDate()) : null; }
  function sameDay(a, b) { return !!a && !!b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate(); }
  function addDays(d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); }
  function addMonths(d, n) { return new Date(d.getFullYear(), d.getMonth() + n, 1); }
  function fmtDate(d) { return d ? d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : ""; }
  function parseDate(s) { if (!s) return null; var t = Date.parse(s); return isNaN(t) ? undefined : dOnly(new Date(t)); }
  var WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
  function datePresets(today) {
    var t = dOnly(today), dow = (t.getDay() + 6) % 7, mon = addDays(t, -dow);
    return [
      { id: "today", label: "Today", start: t, end: t },
      { id: "yesterday", label: "Yesterday", start: addDays(t, -1), end: addDays(t, -1) },
      { id: "this-week", label: "This week", start: mon, end: addDays(mon, 6) },
      { id: "last-week", label: "Last week", start: addDays(mon, -7), end: addDays(mon, -1) },
      { id: "this-month", label: "This month", start: new Date(t.getFullYear(), t.getMonth(), 1), end: new Date(t.getFullYear(), t.getMonth() + 1, 0) },
      { id: "last-month", label: "Last month", start: new Date(t.getFullYear(), t.getMonth() - 1, 1), end: new Date(t.getFullYear(), t.getMonth(), 0) },
      { id: "this-year", label: "This year", start: new Date(t.getFullYear(), 0, 1), end: new Date(t.getFullYear(), 11, 31) },
      { id: "last-year", label: "Last year", start: new Date(t.getFullYear() - 1, 0, 1), end: new Date(t.getFullYear() - 1, 11, 31) },
      { id: "all-time", label: "All time", start: null, end: null, allTime: true }
    ];
  }
  function useMedia(q) {
    var get = function () { return typeof window !== "undefined" && window.matchMedia ? window.matchMedia(q).matches : false; };
    var s = React.useState(get), m = s[0], setM = s[1];
    React.useEffect(function () {
      if (!window.matchMedia) return;
      var mq = window.matchMedia(q), fn = function () { setM(mq.matches); };
      mq.addEventListener ? mq.addEventListener("change", fn) : mq.addListener(fn);
      return function () { mq.removeEventListener ? mq.removeEventListener("change", fn) : mq.removeListener(fn); };
    }, [q]);
    return m;
  }

  function CalendarMonth(props) {
    var month = props.month, first = new Date(month.getFullYear(), month.getMonth(), 1);
    var start = addDays(first, -((first.getDay() + 6) % 7));
    var today = dOnly(new Date());
    var sel = props.selection || {}, hover = props.hoverDate;
    var rs = sel.start, re = sel.end;
    if (props.range && rs && !re && hover) { re = hover < rs ? rs : hover; if (hover < rs) rs = hover; }
    var marked = props.marked || [];
    var cells = [];
    for (var i = 0; i < 42; i++) {
      var d = addDays(start, i), outside = d.getMonth() !== month.getMonth();
      var dis = (props.min && d < dOnly(props.min)) || (props.max && d > dOnly(props.max)) || (props.isDisabled && props.isDisabled(d));
      var isStart = sameDay(d, rs), isEnd = sameDay(d, re), single = !props.range && sameDay(d, sel.start);
      var inRange = props.range && rs && re && d >= rs && d <= re;
      var selected = single || (props.range && (isStart || isEnd));
      var col = i % 7, focus = sameDay(d, props.focusDate);
      var dot = marked.some(function (m) { return sameDay(m, d); });
      (function (d, dis) {
        cells.push(h("div", { key: i, role: "gridcell", "aria-selected": selected || inRange || undefined,
            className: cx("aurora-cal__wrap", inRange && "in-range", inRange && isStart && !sameDay(rs, re) && "is-start", inRange && isEnd && !sameDay(rs, re) && "is-end", inRange && col === 0 && "row-start", inRange && col === 6 && "row-end") },
          h("button", { type: "button", tabIndex: focus ? 0 : -1, disabled: dis, "data-date": d.toDateString(),
              "aria-label": d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" }), "aria-current": sameDay(d, today) ? "date" : undefined,
              className: cx("aurora-cal__day", outside && "is-outside", sameDay(d, today) && "is-today", selected && "is-selected", inRange && !selected && "is-between"),
              onClick: function () { props.onPick(d); }, onMouseEnter: function () { if (props.onHover) props.onHover(d); }, onFocus: function () { props.onFocusDate(d); } },
            d.getDate(), dot ? h("span", { className: "aurora-cal__dot", "aria-hidden": true }) : null)));
      })(d, dis);
    }
    var weeks = [];
    for (var w = 0; w < 6; w++) weeks.push(h("div", { key: w, role: "row", className: "aurora-cal__row" }, cells.slice(w * 7, w * 7 + 7)));
    return h("div", { className: "aurora-cal" },
      h("div", { className: "aurora-cal__head" },
        h(Button, { hierarchy: "tertiary", size: "sm", iconOnly: Icon("chevron-left"), "aria-label": "Previous month", onClick: function () { props.onMonth(-1); } }),
        h("p", { className: "aurora-cal__month", "aria-live": "polite" }, month.toLocaleDateString("en-US", { month: "long", year: "numeric" })),
        h(Button, { hierarchy: "tertiary", size: "sm", iconOnly: Icon("chevron-right"), "aria-label": "Next month", onClick: function () { props.onMonth(1); } })),
      props.toolbar || null,
      h("div", { role: "grid", className: "aurora-cal__grid", onKeyDown: props.onGridKey, onMouseLeave: function () { if (props.onHover) props.onHover(null); } },
        h("div", { role: "row", className: "aurora-cal__row aurora-cal__weekdays" }, WEEKDAYS.map(function (w) { return h("span", { key: w, role: "columnheader", className: "aurora-cal__wd" }, w); })),
        weeks));
  }

  function DateField(props) {
    var s = React.useState(fmtDate(props.value)), text = s[0], setText = s[1];
    React.useEffect(function () { setText(fmtDate(props.value)); }, [props.value && props.value.getTime()]);
    var commit = function () { var d = parseDate(text); if (d === undefined) setText(fmtDate(props.value)); else props.onChange(d); };
    return h("span", { className: "aurora-datefield" },
      h("input", { type: "text", className: "aurora-datefield__input", value: text, placeholder: props.placeholder || "Select date", "aria-label": props.label,
        onChange: function (e) { setText(e.target.value); }, onBlur: commit, onKeyDown: function (e) { if (e.key === "Enter") { e.preventDefault(); commit(); } } }),
      props.value ? h("button", { type: "button", className: "aurora-datefield__clear", "aria-label": "Clear " + (props.label || "date").toLowerCase(), onClick: function () { setText(""); props.onChange(null); } }, Icon("x-close")) : null);
  }

  function DatePicker(props) {
    var range = props.mode === "range";
    var actions = props.actions !== false;
    var mobile = useMedia("(max-width: 639px)");
    var vs = React.useState(props.defaultValue || null), inner = vs[0], setInner = vs[1];
    var value = props.value !== undefined ? props.value : inner;
    var toSel = function (v) { return range ? { start: v && v.start ? dOnly(v.start) : null, end: v && v.end ? dOnly(v.end) : null, preset: v && v.preset } : { start: v ? dOnly(v) : null }; };
    var os = React.useState(false), open = os[0], setOpen = os[1];
    var ds = React.useState(toSel(value)), draft = ds[0], setDraft = ds[1];
    var anchor = (range ? draft.start : draft.start) || dOnly(new Date());
    var ms = React.useState(new Date(anchor.getFullYear(), anchor.getMonth(), 1)), month = ms[0], setMonth = ms[1];
    var fs = React.useState(anchor), focusDate = fs[0], setFocusDate = fs[1];
    var hs = React.useState(null), hoverDate = hs[0], setHoverDate = hs[1];
    var ref = React.useRef(null), popRef = React.useRef(null);
    var presets = props.presets || datePresets(new Date());

    var openPicker = function () {
      var sel = toSel(value), a = sel.start || dOnly(new Date());
      setDraft(sel); setMonth(new Date(a.getFullYear(), a.getMonth(), 1)); setFocusDate(a); setOpen(true);
    };
    var close = function (refocus) { setOpen(false); setHoverDate(null); if (refocus && ref.current) { var b = ref.current.querySelector(".aurora-datepicker__trigger"); if (b) b.focus(); } };
    useDismiss(ref, open && !mobile, function () { close(false); });
    React.useEffect(function () {
      if (!open || !popRef.current) return;
      var b = popRef.current.querySelector('.aurora-cal__day[tabindex="0"]'); if (b) b.focus({ preventScroll: true });
    }, [open]);

    var emit = function (sel) {
      var out = range ? { start: sel.start, end: sel.end, preset: sel.preset } : sel.start;
      if (props.value === undefined) setInner(out);
      if (props.onChange) props.onChange(out);
    };
    var setSel = function (sel, commitNow) { setDraft(sel); if (!actions && commitNow) { emit(sel); close(true); } };
    var pick = function (d) {
      setFocusDate(d);
      if (!range) { setSel({ start: d }, true); return; }
      if (!draft.start || draft.end) { setSel({ start: d, end: null }); return; }
      if (d < draft.start) setSel({ start: d, end: draft.start }, true); else setSel({ start: draft.start, end: d }, true);
    };
    var moveFocus = function (d) {
      setFocusDate(d);
      var months = range && !mobile ? 2 : 1, last = addMonths(month, months - 1);
      if (d < month) setMonth(new Date(d.getFullYear(), d.getMonth(), 1));
      else if (d > new Date(last.getFullYear(), last.getMonth() + 1, 0)) setMonth(addMonths(new Date(d.getFullYear(), d.getMonth(), 1), -(months - 1)));
      setTimeout(function () { if (!popRef.current) return; var b = popRef.current.querySelector('[data-date="' + d.toDateString() + '"]'); if (b) b.focus(); }, 0);
    };
    var onGridKey = function (e) {
      var k = e.key, d = focusDate;
      var map = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
      if (map[k] != null) { e.preventDefault(); moveFocus(addDays(d, map[k])); }
      else if (k === "PageUp" || k === "PageDown") { e.preventDefault(); var n = new Date(d.getFullYear(), d.getMonth() + (k === "PageUp" ? -1 : 1), Math.min(d.getDate(), 28)); moveFocus(n); }
      else if (k === "Home") { e.preventDefault(); moveFocus(addDays(d, -((d.getDay() + 6) % 7))); }
      else if (k === "End") { e.preventDefault(); moveFocus(addDays(d, 6 - ((d.getDay() + 6) % 7))); }
    };
    var onPopKey = function (e) { if (e.key === "Escape") { e.stopPropagation(); close(true); } };
    var apply = function () { emit(draft); close(true); };
    var choosePreset = function (p) {
      var sel = { start: p.start, end: p.end, preset: p.id };
      setDraft(sel);
      if (p.start) { setMonth(new Date(p.start.getFullYear(), p.start.getMonth(), 1)); setFocusDate(p.start); }
      if (!actions) { emit(sel); close(true); }
    };

    var label;
    if (range) {
      var v = toSel(value), pre = v.preset && presets.find(function (p) { return p.id === v.preset; });
      label = pre && pre.allTime ? pre.label : v.start ? fmtDate(v.start) + " – " + fmtDate(v.end || v.start) : (props.placeholder || "Select dates");
    } else label = value ? fmtDate(dOnly(value)) : (props.placeholder || "Select date");
    var trigger = h(Button, { hierarchy: "secondary", size: "md", iconLeading: Icon("calendar"), disabled: props.disabled,
      className: cx("aurora-datepicker__trigger", open && "is-open", !(range ? toSel(value).start || toSel(value).preset : value) && "is-placeholder"),
      "aria-haspopup": "dialog", "aria-expanded": open, "aria-label": props.label ? props.label + ": " + label : undefined,
      onClick: function () { open ? close(false) : openPicker(); } }, label);

    var calProps = { selection: draft, range: range, hoverDate: range ? hoverDate : null, onHover: range ? setHoverDate : null, focusDate: focusDate, onFocusDate: setFocusDate,
      onPick: pick, onGridKey: onGridKey, min: props.min, max: props.max, isDisabled: props.isDateDisabled, marked: props.markedDates,
      onMonth: function (n) { setMonth(addMonths(month, n)); } };
    var startField = h(DateField, { key: "s", label: range ? "Start date" : "Date", value: draft.start, onChange: function (d) { setDraft(range ? { start: d, end: draft.end && d && draft.end < d ? d : draft.end } : { start: d }); if (d) setMonth(new Date(d.getFullYear(), d.getMonth(), 1)); } });
    var endField = range ? h(DateField, { key: "e", label: "End date", value: draft.end, onChange: function (d) { setDraft({ start: draft.start && d && draft.start > d ? d : draft.start, end: d }); } }) : null;
    var fields = range ? h("div", { className: "aurora-datepicker__fields" }, startField, h("span", { className: "aurora-datepicker__dash", "aria-hidden": true }, "–"), endField) : null;
    var buttons = actions ? h("div", { className: "aurora-datepicker__buttons" },
      h(Button, { hierarchy: "secondary", size: "md", onClick: function () { close(true); } }, props.cancelLabel || "Cancel"),
      h(Button, { hierarchy: "primary", size: "md", onClick: apply, disabled: range && !!draft.start && !draft.end }, props.applyLabel || "Apply")) : null;

    var body;
    if (!range) {
      var todayD = dOnly(new Date());
      body = h("div", { className: "aurora-datepicker__single" },
        h(CalendarMonth, Object.assign({}, calProps, { month: month,
          toolbar: h("div", { className: "aurora-datepicker__toolbar" }, startField,
            h(Button, { hierarchy: "secondary", size: "md", onClick: function () { setFocusDate(todayD); setMonth(new Date(todayD.getFullYear(), todayD.getMonth(), 1)); setSel({ start: todayD }, true); } }, props.todayLabel || "Today")) })),
        buttons ? h("div", { className: "aurora-datepicker__footer aurora-datepicker__footer--fill" }, buttons) : null);
    } else if (mobile) {
      body = h("div", { className: "aurora-datepicker__single" },
        h(CalendarMonth, Object.assign({}, calProps, { month: month,
          toolbar: h(React.Fragment, null, fields,
            h("div", { className: "aurora-datepicker__quick" }, presets.slice(2, 5).map(function (p) {
              return h(Button, { key: p.id, hierarchy: draft.preset === p.id ? "link-color" : "link", size: "sm", onClick: function () { choosePreset(p); } }, p.label);
            }))) })),
        buttons ? h("div", { className: "aurora-datepicker__footer aurora-datepicker__footer--fill" }, buttons) : null);
    } else {
      body = h("div", { className: "aurora-datepicker__range" },
        h("div", { className: "aurora-datepicker__presets", role: "listbox", "aria-label": "Date ranges" }, presets.map(function (p) {
          var cur = draft.preset === p.id;
          return h("button", { key: p.id, type: "button", role: "option", "aria-selected": cur, className: cx("aurora-datepicker__preset", cur && "is-current"), onClick: function () { choosePreset(p); } }, p.label);
        })),
        h("div", { className: "aurora-datepicker__main" },
          h("div", { className: "aurora-datepicker__months" },
            h(CalendarMonth, Object.assign({}, calProps, { month: month })),
            h(CalendarMonth, Object.assign({}, calProps, { month: addMonths(month, 1) }))),
          h("div", { className: "aurora-datepicker__footer" }, fields, buttons)));
    }
    var pop = open ? h("div", { ref: popRef, role: "dialog", "aria-modal": mobile || undefined, "aria-label": range ? "Choose dates" : "Choose date", onKeyDown: onPopKey,
      className: cx("aurora-datepicker__panel", range && !mobile && "aurora-datepicker__panel--range") }, body) : null;
    if (pop && mobile) pop = h("div", { className: "aurora-datepicker__overlay", onMouseDown: function (e) { if (e.target === e.currentTarget) close(true); } }, pop);
    return h("div", { ref: ref, className: cx("aurora-datepicker", props.align === "right" && "aurora-datepicker--right", props.className) }, trigger, pop);
  }

  /* ---------- FileUpload, FileUploadItem ---------- */
  function fmtSize(b) {
    if (typeof b !== "number") return b;
    if (b < 1024) return b + " B";
    if (b < 1024 * 1024) return Math.round(b / 1024) + " KB";
    return (b / 1024 / 1024).toFixed(b < 10 * 1024 * 1024 ? 1 : 0).replace(/\.0$/, "") + " MB";
  }
  function FileUpload(props) {
    var inputRef = React.useRef(null);
    var ds = React.useState(false), drag = ds[0], setDrag = ds[1];
    var depth = React.useRef(0);
    var dis = !!props.disabled;
    var take = function (list) {
      var files = Array.prototype.slice.call(list || []);
      if (!files.length || dis) return;
      if (props.multiple === false) files = files.slice(0, 1);
      if (props.onFiles) props.onFiles(files);
    };
    var browse = function () { if (!dis && inputRef.current) inputRef.current.click(); };
    var hintId = props.hint ? "aurora-fu-" + (props.id || "hint") : undefined;
    return h("div", { className: cx("aurora-file-upload", drag && "is-active", dis && "is-disabled", props.className),
        role: "button", tabIndex: dis ? -1 : 0, "aria-disabled": dis || undefined, "aria-label": (props.actionLabel || "Click to upload") + " " + (props.dragLabel || "or drag and drop"),
        "aria-describedby": hintId,
        onClick: function (e) { if (e.target.closest && e.target.closest("a")) return; browse(); },
        onKeyDown: function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); browse(); } },
        onDragEnter: function (e) { e.preventDefault(); if (dis) return; depth.current++; setDrag(true); },
        onDragOver: function (e) { e.preventDefault(); },
        onDragLeave: function () { depth.current = Math.max(0, depth.current - 1); if (!depth.current) setDrag(false); },
        onDrop: function (e) { e.preventDefault(); depth.current = 0; setDrag(false); take(e.dataTransfer && e.dataTransfer.files); } },
      h("input", { ref: inputRef, type: "file", hidden: true, tabIndex: -1, multiple: props.multiple !== false, accept: props.accept, disabled: dis,
        onChange: function (e) { take(e.target.files); e.target.value = ""; } }),
      h("span", { className: "aurora-file-upload__icon", "aria-hidden": true }, props.icon || Icon("upload-cloud-02")),
      h("span", { className: "aurora-file-upload__text" },
        h("span", { className: "aurora-file-upload__action" }, h("span", { className: "aurora-file-upload__link" }, props.actionLabel || "Click to upload"), " ", props.dragLabel || "or drag and drop"),
        props.hint ? h("span", { className: "aurora-file-upload__hint", id: hintId }, props.hint) : null));
  }

  function ProgressRing(props) {
    var r = 13, c = 2 * Math.PI * r, p = props.value;
    var det = typeof p === "number";
    return h("svg", { className: cx("aurora-ring", !det && "is-spinning"), width: 32, height: 32, viewBox: "0 0 32 32", fill: "none", role: "progressbar",
        "aria-label": props.label || "Upload progress", "aria-valuemin": det ? 0 : undefined, "aria-valuemax": det ? 100 : undefined, "aria-valuenow": det ? Math.round(p) : undefined },
      h("circle", { className: "aurora-ring__track", cx: 16, cy: 16, r: r, strokeWidth: 4 }),
      h("circle", { className: "aurora-ring__fill", cx: 16, cy: 16, r: r, strokeWidth: 4, strokeLinecap: "round", transform: "rotate(-90 16 16)",
        strokeDasharray: (det ? c * Math.max(0, Math.min(100, p)) / 100 : c * 0.25).toFixed(2) + " " + c.toFixed(2) }));
  }

  function FileUploadItem(props) {
    var status = props.status || (props.href && !props.size ? "link" : "complete");
    var name = props.name || props.href;
    var size = fmtSize(props.size);
    var lead = props.selectable ? h(Checkbox, { size: "md", checked: !!props.checked, onChange: props.onCheckedChange, "aria-label": "Select " + name }) : null;
    var remove = props.onRemove ? h(Button, { key: "rm", hierarchy: "tertiary", size: "sm", destructive: true, iconOnly: Icon("trash-01"), "aria-label": "Delete " + name, onClick: props.onRemove }) : null;
    var body, trail = [];
    if (status === "link") {
      body = h("a", { className: "aurora-fu-item__name aurora-fu-item__name--link", href: props.href, target: "_blank", rel: "noopener noreferrer" }, name);
      trail = [remove, props.href ? h(Button, { key: "cp", hierarchy: "tertiary", size: "sm", iconOnly: Icon("link-04"), "aria-label": props.linkActionLabel || "Copy link", onClick: props.onCopyLink || function () { if (navigator.clipboard) navigator.clipboard.writeText(props.href); } }) : null];
    } else if (status === "uploading" || status === "success") {
      var up = status === "uploading";
      body = h("span", { className: "aurora-fu-item__progress" },
        h("span", { className: "aurora-fu-item__text" }, h("span", { className: "aurora-fu-item__name" }, name), size ? h("span", { className: "aurora-fu-item__meta" }, size) : null),
        h("span", { className: "aurora-fu-item__state", "aria-live": "polite" }, up ? (props.onCancel ? ["Uploading", h("br", { key: "b" }), "Tap to cancel"] : "Uploading") : ["Upload", h("br", { key: "b" }), "complete"]));
      var ring = up ? h(ProgressRing, { value: props.progress, label: "Uploading " + name }) : h("span", { className: "aurora-fu-item__check", "aria-hidden": true }, Icon("check"));
      trail = [up && props.onCancel ? h("button", { key: "c", type: "button", className: "aurora-fu-item__cancel", "aria-label": "Cancel upload of " + name, onClick: props.onCancel }, ring) : h("span", { key: "r", className: "aurora-fu-item__ringwrap" }, ring)];
    } else if (status === "error") {
      body = h("span", { className: "aurora-fu-item__text" },
        h("span", { className: "aurora-fu-item__name" }, name),
        h("span", { className: "aurora-fu-item__meta", role: "alert" }, props.error || "Upload failed, please try again"),
        props.onRetry ? h(Button, { hierarchy: "link", size: "sm", className: "aurora-fu-item__retry", onClick: props.onRetry }, props.retryLabel || "Try again") : null);
      trail = [remove];
    } else {
      body = h("span", { className: "aurora-fu-item__text" }, h("span", { className: "aurora-fu-item__name" }, name), size && props.showSize !== false ? h("span", { className: "aurora-fu-item__meta" }, size) : null);
      trail = [remove, props.onDownload ? h(Button, { key: "dl", hierarchy: "tertiary-color", size: "sm", iconOnly: Icon("download-01"), "aria-label": "Download " + name, onClick: props.onDownload }) : null];
    }
    return h("div", { className: cx("aurora-fu-item", "aurora-fu-item--" + status, props.className) },
      lead, h("div", { className: "aurora-fu-item__body" }, body),
      props.children || null,
      h("div", { className: "aurora-fu-item__actions" }, trail));
  }

  /* ---------- Illustrations (from Aurora 4.0 "Illustration"; colors themable through --ill-* ) ---------- */
  var ILLUSTRATIONS = {"box-gray-lg":"<svg width=\"220\" height=\"188\" aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 220 188\" fill=\"none\"><circle cx=\"110\" cy=\"108\" r=\"80\" style=\"fill:var(--ill-EAECF0,#EAECF0)\"/><circle cx=\"26\" cy=\"48\" r=\"8\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><circle cx=\"198\" cy=\"154\" r=\"6\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><circle cx=\"25\" cy=\"166\" r=\"10\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><circle cx=\"210\" cy=\"74\" r=\"10\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><circle cx=\"191\" cy=\"39\" r=\"7\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><g filter=\"url(#filter0_dd_1182_2727)\"><path d=\"M110 74.9529L116.912 72.0578L110.001 75.002V157.432L173.69 130.743V48.2767L174 48.1466L173.69 48.009V47.8705L173.53 47.9384L110.503 20L46 47.4765L46.3053 47.6076L46 129.74L110 157.383L110 74.9529Z\" style=\"fill:var(--ill-F9FAFB,#F9FAFB)\"/><path d=\"M110 74.953V157.383L46 129.739L46.3053 47.6075L110 74.953Z\" fill=\"url(#paint0_linear_1182_2727)\"/><path d=\"M110.001 75.002V157.432L173.69 130.743V47.8705L110.001 75.002Z\" fill=\"url(#paint1_linear_1182_2727)\"/><path d=\"M110 74.9529L174 48.1466L110.503 20L46 47.4765L110 74.9529Z\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><path d=\"M70.1256 37.1998L133.882 64.9503L134.461 85.173L152.299 77.8126L151.759 57.4622L86.1173 30.3877L70.1256 37.1998Z\" style=\"fill:var(--ill-EAECF0,#EAECF0)\"/></g><foreignObject x=\"74\" y=\"116\" width=\"72\" height=\"72\"><div xmlns=\"http://www.w3.org/1999/xhtml\" style=\"backdrop-filter:blur(4px);clip-path:url(#bgblur_0_1182_2727_clip_path);height:100%;width:100%\"></div></foreignObject><g data-figma-bg-blur-radius=\"8\"><path d=\"M82 136C82 129.373 87.3726 124 94 124H126C132.627 124 138 129.373 138 136V168C138 174.627 132.627 180 126 180H94C87.3726 180 82 174.627 82 168V136Z\" style=\"fill:var(--ill-344054,#344054)\" fill-opacity=\"0.4\"/><path d=\"M114.667 156.667L110 152L105.333 156.667M110 152V162.5M119.333 157.533C120.758 156.356 121.667 154.576 121.667 152.583C121.667 149.04 118.794 146.167 115.25 146.167C114.995 146.167 114.757 146.034 114.627 145.814C113.106 143.232 110.297 141.5 107.083 141.5C102.251 141.5 98.3333 145.418 98.3333 150.25C98.3333 152.66 99.308 154.843 100.885 156.426\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g><defs><filter id=\"filter0_dd_1182_2727\" x=\"26\" y=\"0\" width=\"168\" height=\"177.432\" filterUnits=\"userSpaceOnUse\" color-interpolation-filters=\"sRGB\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect1_dropShadow_1182_2727\"/><feOffset/><feGaussianBlur stdDeviation=\"4\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.03 0\"/><feBlend mode=\"normal\" in2=\"BackgroundImageFix\" result=\"effect1_dropShadow_1182_2727\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect2_dropShadow_1182_2727\"/><feOffset/><feGaussianBlur stdDeviation=\"12\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.08 0\"/><feBlend mode=\"normal\" in2=\"effect1_dropShadow_1182_2727\" result=\"effect2_dropShadow_1182_2727\"/><feBlend mode=\"normal\" in=\"SourceGraphic\" in2=\"effect2_dropShadow_1182_2727\" result=\"shape\"/></filter><clipPath id=\"bgblur_0_1182_2727_clip_path\" transform=\"translate(-74 -116)\"><path d=\"M82 136C82 129.373 87.3726 124 94 124H126C132.627 124 138 129.373 138 136V168C138 174.627 132.627 180 126 180H94C87.3726 180 82 174.627 82 168V136Z\"/></clipPath><linearGradient id=\"paint0_linear_1182_2727\" x1=\"46\" y1=\"130.154\" x2=\"71.2754\" y2=\"61.7013\" gradientUnits=\"userSpaceOnUse\"><stop style=\"stop-color:var(--ill-DEE1E8,#DEE1E8)\"/><stop offset=\"1\" style=\"stop-color:var(--ill-EFF1F5,#EFF1F5)\"/></linearGradient><linearGradient id=\"paint1_linear_1182_2727\" x1=\"110\" y1=\"76.6154\" x2=\"182.166\" y2=\"90.983\" gradientUnits=\"userSpaceOnUse\"><stop style=\"stop-color:var(--ill-E4E7EC,#E4E7EC)\"/><stop offset=\"1\" style=\"stop-color:var(--ill-F2F4F7,#F2F4F7)\"/></linearGradient></defs></svg>","box-gray-md":"<svg width=\"172\" height=\"156\" aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 172 156\" fill=\"none\"><circle cx=\"86\" cy=\"92\" r=\"64\" style=\"fill:var(--ill-EAECF0,#EAECF0)\"/><circle cx=\"20\" cy=\"48\" r=\"6\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><circle cx=\"17\" cy=\"140\" r=\"8\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><circle cx=\"160\" cy=\"64\" r=\"8\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><circle cx=\"149\" cy=\"37\" r=\"5\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><g filter=\"url(#filter0_dd_1182_1923)\"><path d=\"M86 64.6493L91.6161 62.297L86.0007 64.6891V131.664L137.748 109.979V42.9748L138 42.8691L137.748 42.7573V42.6448L137.618 42.6999L86.4084 20L34 42.3246L34.2481 42.4312L34 109.163L86 131.624L86 64.6493Z\" style=\"fill:var(--ill-F9FAFB,#F9FAFB)\"/><path d=\"M86 64.6492V131.624L34 109.163L34.2481 42.431L86 64.6492Z\" fill=\"url(#paint0_linear_1182_1923)\"/><path d=\"M86.0008 64.6891V131.664L137.748 109.979V42.6448L86.0008 64.6891Z\" fill=\"url(#paint1_linear_1182_1923)\"/><path d=\"M86 64.6493L138 42.8691L86.4084 20L34 42.3246L86 64.6493Z\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><path d=\"M53.6021 33.9748L105.404 56.5221L105.874 72.953L120.368 66.9727L119.93 50.438L66.5954 28.4399L53.6021 33.9748Z\" style=\"fill:var(--ill-EAECF0,#EAECF0)\"/></g><foreignObject x=\"50\" y=\"84\" width=\"72\" height=\"72\"><div xmlns=\"http://www.w3.org/1999/xhtml\" style=\"backdrop-filter:blur(4px);clip-path:url(#bgblur_0_1182_1923_clip_path);height:100%;width:100%\"></div></foreignObject><g data-figma-bg-blur-radius=\"8\"><path d=\"M58 104C58 97.3726 63.3726 92 70 92H102C108.627 92 114 97.3726 114 104V136C114 142.627 108.627 148 102 148H70C63.3726 148 58 142.627 58 136V104Z\" style=\"fill:var(--ill-344054,#344054)\" fill-opacity=\"0.4\"/><path d=\"M90.6667 124.667L86 120L81.3333 124.667M86 120V130.5M95.3333 125.533C96.7584 124.356 97.6667 122.576 97.6667 120.583C97.6667 117.04 94.7938 114.167 91.25 114.167C90.9951 114.167 90.7566 114.034 90.6272 113.814C89.1057 111.232 86.2968 109.5 83.0833 109.5C78.2509 109.5 74.3333 113.418 74.3333 118.25C74.3333 120.66 75.308 122.843 76.8848 124.426\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g><defs><filter id=\"filter0_dd_1182_1923\" x=\"14\" y=\"0\" width=\"144\" height=\"151.664\" filterUnits=\"userSpaceOnUse\" color-interpolation-filters=\"sRGB\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect1_dropShadow_1182_1923\"/><feOffset/><feGaussianBlur stdDeviation=\"4\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.03 0\"/><feBlend mode=\"normal\" in2=\"BackgroundImageFix\" result=\"effect1_dropShadow_1182_1923\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect2_dropShadow_1182_1923\"/><feOffset/><feGaussianBlur stdDeviation=\"12\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.08 0\"/><feBlend mode=\"normal\" in2=\"effect1_dropShadow_1182_1923\" result=\"effect2_dropShadow_1182_1923\"/><feBlend mode=\"normal\" in=\"SourceGraphic\" in2=\"effect2_dropShadow_1182_1923\" result=\"shape\"/></filter><clipPath id=\"bgblur_0_1182_1923_clip_path\" transform=\"translate(-50 -84)\"><path d=\"M58 104C58 97.3726 63.3726 92 70 92H102C108.627 92 114 97.3726 114 104V136C114 142.627 108.627 148 102 148H70C63.3726 148 58 142.627 58 136V104Z\"/></clipPath><linearGradient id=\"paint0_linear_1182_1923\" x1=\"34\" y1=\"109.5\" x2=\"54.5363\" y2=\"53.8822\" gradientUnits=\"userSpaceOnUse\"><stop style=\"stop-color:var(--ill-DEE1E8,#DEE1E8)\"/><stop offset=\"1\" style=\"stop-color:var(--ill-EFF1F5,#EFF1F5)\"/></linearGradient><linearGradient id=\"paint1_linear_1182_1923\" x1=\"86.0001\" y1=\"66\" x2=\"144.635\" y2=\"77.6737\" gradientUnits=\"userSpaceOnUse\"><stop style=\"stop-color:var(--ill-E4E7EC,#E4E7EC)\"/><stop offset=\"1\" style=\"stop-color:var(--ill-F2F4F7,#F2F4F7)\"/></linearGradient></defs></svg>","box-gray-sm":"<svg width=\"152\" height=\"144\" aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 152 144\" fill=\"none\"><circle cx=\"76\" cy=\"78\" r=\"52\" style=\"fill:var(--ill-EAECF0,#EAECF0)\"/><circle cx=\"21\" cy=\"45\" r=\"5\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><circle cx=\"18\" cy=\"129\" r=\"7\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><circle cx=\"145\" cy=\"61\" r=\"7\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><circle cx=\"134\" cy=\"34\" r=\"4\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><g filter=\"url(#filter0_dd_1182_1936)\"><path d=\"M76 56.0629L80.536 54.1629L76.0006 56.0951V110.19L117.796 92.6754V38.5566L118 38.4712L117.796 38.3809V38.29L117.692 38.3346L76.3298 20L34 38.0314L34.2004 38.1175L34 92.0166L76 110.158L76 56.0629Z\" style=\"fill:var(--ill-F9FAFB,#F9FAFB)\"/><path d=\"M76 56.063V110.158L34 92.0166L34.2004 38.1176L76 56.063Z\" fill=\"url(#paint0_linear_1182_1936)\"/><path d=\"M76.0008 56.0951V110.19L117.796 92.6754V38.29L76.0008 56.0951Z\" fill=\"url(#paint1_linear_1182_1936)\"/><path d=\"M76 56.0629L118 38.4712L76.3298 20L34 38.0314L76 56.0629Z\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><path d=\"M49.8324 31.2873L91.6722 49.4986L92.0523 62.7698L103.759 57.9395L103.405 44.5846L60.327 26.8169L49.8324 31.2873Z\" style=\"fill:var(--ill-EAECF0,#EAECF0)\"/></g><foreignObject x=\"44\" y=\"80\" width=\"64\" height=\"64\"><div xmlns=\"http://www.w3.org/1999/xhtml\" style=\"backdrop-filter:blur(4px);clip-path:url(#bgblur_0_1182_1936_clip_path);height:100%;width:100%\"></div></foreignObject><g data-figma-bg-blur-radius=\"8\"><path d=\"M52 98C52 92.4772 56.4772 88 62 88H90C95.5229 88 100 92.4772 100 98V126C100 131.523 95.5228 136 90 136H62C56.4772 136 52 131.523 52 126V98Z\" style=\"fill:var(--ill-344054,#344054)\" fill-opacity=\"0.4\"/><path d=\"M80 116L76 112L72 116M76 112V121M84 116.743C85.2215 115.734 86 114.208 86 112.5C86 109.462 83.5376 107 80.5 107C80.2815 107 80.0771 106.886 79.9661 106.698C78.6621 104.485 76.2544 103 73.5 103C69.3579 103 66 106.358 66 110.5C66 112.566 66.8354 114.437 68.1869 115.794\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g><defs><filter id=\"filter0_dd_1182_1936\" x=\"14\" y=\"0\" width=\"124\" height=\"130.19\" filterUnits=\"userSpaceOnUse\" color-interpolation-filters=\"sRGB\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect1_dropShadow_1182_1936\"/><feOffset/><feGaussianBlur stdDeviation=\"4\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.03 0\"/><feBlend mode=\"normal\" in2=\"BackgroundImageFix\" result=\"effect1_dropShadow_1182_1936\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect2_dropShadow_1182_1936\"/><feOffset/><feGaussianBlur stdDeviation=\"12\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.08 0\"/><feBlend mode=\"normal\" in2=\"effect1_dropShadow_1182_1936\" result=\"effect2_dropShadow_1182_1936\"/><feBlend mode=\"normal\" in=\"SourceGraphic\" in2=\"effect2_dropShadow_1182_1936\" result=\"shape\"/></filter><clipPath id=\"bgblur_0_1182_1936_clip_path\" transform=\"translate(-44 -80)\"><path d=\"M52 98C52 92.4772 56.4772 88 62 88H90C95.5229 88 100 92.4772 100 98V126C100 131.523 95.5228 136 90 136H62C56.4772 136 52 131.523 52 126V98Z\"/></clipPath><linearGradient id=\"paint0_linear_1182_1936\" x1=\"34\" y1=\"92.2885\" x2=\"50.587\" y2=\"47.3666\" gradientUnits=\"userSpaceOnUse\"><stop style=\"stop-color:var(--ill-DEE1E8,#DEE1E8)\"/><stop offset=\"1\" style=\"stop-color:var(--ill-EFF1F5,#EFF1F5)\"/></linearGradient><linearGradient id=\"paint1_linear_1182_1936\" x1=\"76.0002\" y1=\"57.1539\" x2=\"123.359\" y2=\"66.5826\" gradientUnits=\"userSpaceOnUse\"><stop style=\"stop-color:var(--ill-E4E7EC,#E4E7EC)\"/><stop offset=\"1\" style=\"stop-color:var(--ill-F2F4F7,#F2F4F7)\"/></linearGradient></defs></svg>","box-primary-lg":"<svg width=\"220\" height=\"188\" aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 220 188\" fill=\"none\"><circle cx=\"110\" cy=\"108\" r=\"80\" style=\"fill:var(--ill-D9D6FE,#D9D6FE)\"/><circle cx=\"26\" cy=\"48\" r=\"8\" style=\"fill:var(--ill-EBE9FE,#EBE9FE)\"/><circle cx=\"198\" cy=\"154\" r=\"6\" style=\"fill:var(--ill-EBE9FE,#EBE9FE)\"/><circle cx=\"25\" cy=\"166\" r=\"10\" style=\"fill:var(--ill-EBE9FE,#EBE9FE)\"/><circle cx=\"210\" cy=\"74\" r=\"10\" style=\"fill:var(--ill-EBE9FE,#EBE9FE)\"/><circle cx=\"191\" cy=\"39\" r=\"7\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><g filter=\"url(#filter0_dd_1182_2534)\"><path d=\"M110 74.9529L116.912 72.0578L110.001 75.002V157.432L173.69 130.743V48.2767L174 48.1466L173.69 48.009V47.8705L173.53 47.9384L110.503 20L46 47.4765L46.3053 47.6076L46 129.74L110 157.383L110 74.9529Z\" style=\"fill:var(--ill-F9FAFB,#F9FAFB)\"/><path d=\"M110 74.9531V157.383L46 129.74L46.3053 47.6076L110 74.9531Z\" fill=\"url(#paint0_linear_1182_2534)\"/><path d=\"M110.001 75.002V157.432L173.69 130.744V47.8705L110.001 75.002Z\" fill=\"url(#paint1_linear_1182_2534)\"/><path d=\"M110 74.9529L174 48.1466L110.503 20L46 47.4765L110 74.9529Z\" style=\"fill:var(--ill-EBE9FE,#EBE9FE)\"/><path d=\"M70.1256 37.1997L133.882 64.9503L134.461 85.173L152.299 77.8125L151.759 57.4622L86.1173 30.3876L70.1256 37.1997Z\" style=\"fill:var(--ill-D9D6FE,#D9D6FE)\"/></g><foreignObject x=\"74\" y=\"116\" width=\"72\" height=\"72\"><div xmlns=\"http://www.w3.org/1999/xhtml\" style=\"backdrop-filter:blur(4px);clip-path:url(#bgblur_0_1182_2534_clip_path);height:100%;width:100%\"></div></foreignObject><g data-figma-bg-blur-radius=\"8\"><path d=\"M82 136C82 129.373 87.3726 124 94 124H126C132.627 124 138 129.373 138 136V168C138 174.627 132.627 180 126 180H94C87.3726 180 82 174.627 82 168V136Z\" style=\"fill:var(--ill-6941C6,#6941C6)\" fill-opacity=\"0.4\"/><path d=\"M114.667 156.667L110 152L105.333 156.667M110 152V162.5M119.333 157.533C120.758 156.356 121.667 154.576 121.667 152.583C121.667 149.04 118.794 146.167 115.25 146.167C114.995 146.167 114.757 146.034 114.627 145.814C113.106 143.232 110.297 141.5 107.083 141.5C102.251 141.5 98.3333 145.418 98.3333 150.25C98.3333 152.66 99.308 154.843 100.885 156.426\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g><defs><filter id=\"filter0_dd_1182_2534\" x=\"26\" y=\"0\" width=\"168\" height=\"177.432\" filterUnits=\"userSpaceOnUse\" color-interpolation-filters=\"sRGB\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect1_dropShadow_1182_2534\"/><feOffset/><feGaussianBlur stdDeviation=\"4\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.03 0\"/><feBlend mode=\"normal\" in2=\"BackgroundImageFix\" result=\"effect1_dropShadow_1182_2534\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect2_dropShadow_1182_2534\"/><feOffset/><feGaussianBlur stdDeviation=\"12\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.08 0\"/><feBlend mode=\"normal\" in2=\"effect1_dropShadow_1182_2534\" result=\"effect2_dropShadow_1182_2534\"/><feBlend mode=\"normal\" in=\"SourceGraphic\" in2=\"effect2_dropShadow_1182_2534\" result=\"shape\"/></filter><clipPath id=\"bgblur_0_1182_2534_clip_path\" transform=\"translate(-74 -116)\"><path d=\"M82 136C82 129.373 87.3726 124 94 124H126C132.627 124 138 129.373 138 136V168C138 174.627 132.627 180 126 180H94C87.3726 180 82 174.627 82 168V136Z\"/></clipPath><linearGradient id=\"paint0_linear_1182_2534\" x1=\"46\" y1=\"130.154\" x2=\"71.2754\" y2=\"61.7014\" gradientUnits=\"userSpaceOnUse\"><stop style=\"stop-color:var(--ill-E9D7FE,#E9D7FE)\"/><stop offset=\"1\" style=\"stop-color:var(--ill-F1E6FF,#F1E6FF)\"/></linearGradient><linearGradient id=\"paint1_linear_1182_2534\" x1=\"110\" y1=\"76.6154\" x2=\"182.166\" y2=\"90.983\" gradientUnits=\"userSpaceOnUse\"><stop style=\"stop-color:var(--ill-E9D7FE,#E9D7FE)\"/><stop offset=\"1\" style=\"stop-color:var(--ill-F4EBFF,#F4EBFF)\"/></linearGradient></defs></svg>","box-primary-md":"<svg width=\"172\" height=\"156\" aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 172 156\" fill=\"none\"><circle cx=\"86\" cy=\"92\" r=\"64\" style=\"fill:var(--ill-D9D6FE,#D9D6FE)\"/><circle cx=\"20\" cy=\"48\" r=\"6\" style=\"fill:var(--ill-EBE9FE,#EBE9FE)\"/><circle cx=\"17\" cy=\"140\" r=\"8\" style=\"fill:var(--ill-EBE9FE,#EBE9FE)\"/><circle cx=\"160\" cy=\"64\" r=\"8\" style=\"fill:var(--ill-EBE9FE,#EBE9FE)\"/><circle cx=\"149\" cy=\"37\" r=\"5\" style=\"fill:var(--ill-EBE9FE,#EBE9FE)\"/><g filter=\"url(#filter0_dd_1182_1079)\"><path d=\"M86 64.6493L91.6161 62.297L86.0007 64.6891V131.664L137.748 109.979V42.9748L138 42.8691L137.748 42.7573V42.6448L137.618 42.6999L86.4084 20L34 42.3246L34.2481 42.4312L34 109.163L86 131.624L86 64.6493Z\" style=\"fill:var(--ill-F9FAFB,#F9FAFB)\"/><path d=\"M86 64.6492V131.624L34 109.163L34.2481 42.431L86 64.6492Z\" fill=\"url(#paint0_linear_1182_1079)\"/><path d=\"M86.0008 64.6891V131.663L137.748 109.979V42.6447L86.0008 64.6891Z\" fill=\"url(#paint1_linear_1182_1079)\"/><path d=\"M86 64.6493L138 42.8691L86.4084 20L34 42.3246L86 64.6493Z\" style=\"fill:var(--ill-EBE9FE,#EBE9FE)\"/><path d=\"M53.6021 33.9748L105.404 56.5222L105.874 72.9531L120.368 66.9727L119.93 50.4381L66.5954 28.44L53.6021 33.9748Z\" style=\"fill:var(--ill-D9D6FE,#D9D6FE)\"/></g><foreignObject x=\"50\" y=\"84\" width=\"72\" height=\"72\"><div xmlns=\"http://www.w3.org/1999/xhtml\" style=\"backdrop-filter:blur(4px);clip-path:url(#bgblur_0_1182_1079_clip_path);height:100%;width:100%\"></div></foreignObject><g data-figma-bg-blur-radius=\"8\"><path d=\"M58 104C58 97.3726 63.3726 92 70 92H102C108.627 92 114 97.3726 114 104V136C114 142.627 108.627 148 102 148H70C63.3726 148 58 142.627 58 136V104Z\" style=\"fill:var(--ill-6941C6,#6941C6)\" fill-opacity=\"0.4\"/><path d=\"M90.6667 124.667L86 120L81.3333 124.667M86 120V130.5M95.3333 125.533C96.7584 124.356 97.6667 122.576 97.6667 120.583C97.6667 117.04 94.7938 114.167 91.25 114.167C90.9951 114.167 90.7566 114.034 90.6272 113.814C89.1057 111.232 86.2968 109.5 83.0833 109.5C78.2509 109.5 74.3333 113.418 74.3333 118.25C74.3333 120.66 75.308 122.843 76.8848 124.426\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g><defs><filter id=\"filter0_dd_1182_1079\" x=\"14\" y=\"0\" width=\"144\" height=\"151.664\" filterUnits=\"userSpaceOnUse\" color-interpolation-filters=\"sRGB\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect1_dropShadow_1182_1079\"/><feOffset/><feGaussianBlur stdDeviation=\"4\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.03 0\"/><feBlend mode=\"normal\" in2=\"BackgroundImageFix\" result=\"effect1_dropShadow_1182_1079\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect2_dropShadow_1182_1079\"/><feOffset/><feGaussianBlur stdDeviation=\"12\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.08 0\"/><feBlend mode=\"normal\" in2=\"effect1_dropShadow_1182_1079\" result=\"effect2_dropShadow_1182_1079\"/><feBlend mode=\"normal\" in=\"SourceGraphic\" in2=\"effect2_dropShadow_1182_1079\" result=\"shape\"/></filter><clipPath id=\"bgblur_0_1182_1079_clip_path\" transform=\"translate(-50 -84)\"><path d=\"M58 104C58 97.3726 63.3726 92 70 92H102C108.627 92 114 97.3726 114 104V136C114 142.627 108.627 148 102 148H70C63.3726 148 58 142.627 58 136V104Z\"/></clipPath><linearGradient id=\"paint0_linear_1182_1079\" x1=\"34\" y1=\"109.5\" x2=\"54.5363\" y2=\"53.8822\" gradientUnits=\"userSpaceOnUse\"><stop style=\"stop-color:var(--ill-E9D7FE,#E9D7FE)\"/><stop offset=\"1\" style=\"stop-color:var(--ill-F1E6FF,#F1E6FF)\"/></linearGradient><linearGradient id=\"paint1_linear_1182_1079\" x1=\"86.0001\" y1=\"65.9999\" x2=\"144.635\" y2=\"77.6736\" gradientUnits=\"userSpaceOnUse\"><stop style=\"stop-color:var(--ill-E9D7FE,#E9D7FE)\"/><stop offset=\"1\" style=\"stop-color:var(--ill-F4EBFF,#F4EBFF)\"/></linearGradient></defs></svg>","box-primary-sm":"<svg width=\"152\" height=\"144\" aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 152 144\" fill=\"none\"><circle cx=\"76\" cy=\"78\" r=\"52\" style=\"fill:var(--ill-D9D6FE,#D9D6FE)\"/><circle cx=\"21\" cy=\"45\" r=\"5\" style=\"fill:var(--ill-EBE9FE,#EBE9FE)\"/><circle cx=\"18\" cy=\"129\" r=\"7\" style=\"fill:var(--ill-EBE9FE,#EBE9FE)\"/><circle cx=\"145\" cy=\"61\" r=\"7\" style=\"fill:var(--ill-EBE9FE,#EBE9FE)\"/><circle cx=\"134\" cy=\"34\" r=\"4\" style=\"fill:var(--ill-EBE9FE,#EBE9FE)\"/><g filter=\"url(#filter0_dd_1182_1639)\"><path d=\"M76 56.0629L80.536 54.1629L76.0006 56.0951V110.19L117.796 92.6754V38.5566L118 38.4712L117.796 38.3809V38.29L117.692 38.3346L76.3298 20L34 38.0314L34.2004 38.1175L34 92.0166L76 110.158L76 56.0629Z\" style=\"fill:var(--ill-F9FAFB,#F9FAFB)\"/><path d=\"M76 56.063V110.158L34 92.0166L34.2004 38.1176L76 56.063Z\" fill=\"url(#paint0_linear_1182_1639)\"/><path d=\"M76.0008 56.0951V110.19L117.796 92.6755V38.2901L76.0008 56.0951Z\" fill=\"url(#paint1_linear_1182_1639)\"/><path d=\"M76 56.0629L118 38.4712L76.3298 20L34 38.0314L76 56.0629Z\" style=\"fill:var(--ill-EBE9FE,#EBE9FE)\"/><path d=\"M49.8324 31.2874L91.6722 49.4987L92.0523 62.7698L103.759 57.9396L103.405 44.5846L60.327 26.817L49.8324 31.2874Z\" style=\"fill:var(--ill-D9D6FE,#D9D6FE)\"/></g><foreignObject x=\"44\" y=\"80\" width=\"64\" height=\"64\"><div xmlns=\"http://www.w3.org/1999/xhtml\" style=\"backdrop-filter:blur(4px);clip-path:url(#bgblur_0_1182_1639_clip_path);height:100%;width:100%\"></div></foreignObject><g data-figma-bg-blur-radius=\"8\"><path d=\"M52 98C52 92.4772 56.4772 88 62 88H90C95.5229 88 100 92.4772 100 98V126C100 131.523 95.5228 136 90 136H62C56.4772 136 52 131.523 52 126V98Z\" style=\"fill:var(--ill-6941C6,#6941C6)\" fill-opacity=\"0.4\"/><path d=\"M80 116L76 112L72 116M76 112V121M84 116.743C85.2215 115.734 86 114.208 86 112.5C86 109.462 83.5376 107 80.5 107C80.2815 107 80.0771 106.886 79.9661 106.698C78.6621 104.485 76.2544 103 73.5 103C69.3579 103 66 106.358 66 110.5C66 112.566 66.8354 114.437 68.1869 115.794\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g><defs><filter id=\"filter0_dd_1182_1639\" x=\"14\" y=\"0\" width=\"124\" height=\"130.19\" filterUnits=\"userSpaceOnUse\" color-interpolation-filters=\"sRGB\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect1_dropShadow_1182_1639\"/><feOffset/><feGaussianBlur stdDeviation=\"4\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.03 0\"/><feBlend mode=\"normal\" in2=\"BackgroundImageFix\" result=\"effect1_dropShadow_1182_1639\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect2_dropShadow_1182_1639\"/><feOffset/><feGaussianBlur stdDeviation=\"12\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.08 0\"/><feBlend mode=\"normal\" in2=\"effect1_dropShadow_1182_1639\" result=\"effect2_dropShadow_1182_1639\"/><feBlend mode=\"normal\" in=\"SourceGraphic\" in2=\"effect2_dropShadow_1182_1639\" result=\"shape\"/></filter><clipPath id=\"bgblur_0_1182_1639_clip_path\" transform=\"translate(-44 -80)\"><path d=\"M52 98C52 92.4772 56.4772 88 62 88H90C95.5229 88 100 92.4772 100 98V126C100 131.523 95.5228 136 90 136H62C56.4772 136 52 131.523 52 126V98Z\"/></clipPath><linearGradient id=\"paint0_linear_1182_1639\" x1=\"34\" y1=\"92.2885\" x2=\"50.587\" y2=\"47.3666\" gradientUnits=\"userSpaceOnUse\"><stop style=\"stop-color:var(--ill-E9D7FE,#E9D7FE)\"/><stop offset=\"1\" style=\"stop-color:var(--ill-F1E6FF,#F1E6FF)\"/></linearGradient><linearGradient id=\"paint1_linear_1182_1639\" x1=\"76.0002\" y1=\"57.1539\" x2=\"123.359\" y2=\"66.5827\" gradientUnits=\"userSpaceOnUse\"><stop style=\"stop-color:var(--ill-E9D7FE,#E9D7FE)\"/><stop offset=\"1\" style=\"stop-color:var(--ill-F4EBFF,#F4EBFF)\"/></linearGradient></defs></svg>","cloud-gray-lg":"<svg width=\"220\" height=\"164\" aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 220 164\" fill=\"none\"><circle cx=\"110\" cy=\"84\" r=\"80\" style=\"fill:var(--ill-EAECF0,#EAECF0)\"/><circle cx=\"26\" cy=\"24\" r=\"8\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><circle cx=\"198\" cy=\"130\" r=\"6\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><circle cx=\"25\" cy=\"142\" r=\"10\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><circle cx=\"210\" cy=\"50\" r=\"10\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><circle cx=\"191\" cy=\"15\" r=\"7\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><g filter=\"url(#filter0_dd_1182_2774)\"><path d=\"M113.486 20C96.7495 20 81.9448 28.2701 72.9354 40.9466C69.9934 40.2528 66.9253 39.8857 63.7714 39.8857C41.8063 39.8857 24 57.692 24 79.6571C24 101.622 41.8063 119.429 63.7714 119.429H163.2C182.42 119.429 198 103.848 198 84.6286C198 65.4091 182.42 49.8286 163.2 49.8286C161.835 49.8286 160.488 49.9072 159.164 50.0601C151.546 32.3784 133.961 20 113.486 20Z\" fill-rule=\"evenodd\" clip-rule=\"evenodd\" style=\"fill:var(--ill-F9FAFB,#F9FAFB)\"/><circle cx=\"63.7714\" cy=\"79.6572\" r=\"39.7714\" fill=\"url(#paint0_linear_1182_2774)\"/><circle cx=\"113.486\" cy=\"69.7143\" r=\"49.7143\" fill=\"url(#paint1_linear_1182_2774)\"/><circle cx=\"163.2\" cy=\"84.6286\" r=\"34.8\" fill=\"url(#paint2_linear_1182_2774)\"/></g><foreignObject x=\"74\" y=\"80\" width=\"72\" height=\"72\"><div xmlns=\"http://www.w3.org/1999/xhtml\" style=\"backdrop-filter:blur(4px);clip-path:url(#bgblur_0_1182_2774_clip_path);height:100%;width:100%\"></div></foreignObject><g data-figma-bg-blur-radius=\"8\"><path d=\"M82 100C82 93.3726 87.3726 88 94 88H126C132.627 88 138 93.3726 138 100V132C138 138.627 132.627 144 126 144H94C87.3726 144 82 138.627 82 132V100Z\" style=\"fill:var(--ill-344054,#344054)\" fill-opacity=\"0.4\"/><path d=\"M120.5 126.5L116.417 122.417M119.333 115.417C119.333 120.893 114.893 125.333 109.417 125.333C103.94 125.333 99.5 120.893 99.5 115.417C99.5 109.94 103.94 105.5 109.417 105.5C114.893 105.5 119.333 109.94 119.333 115.417Z\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g><defs><filter id=\"filter0_dd_1182_2774\" x=\"4\" y=\"0\" width=\"214\" height=\"139.429\" filterUnits=\"userSpaceOnUse\" color-interpolation-filters=\"sRGB\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect1_dropShadow_1182_2774\"/><feOffset/><feGaussianBlur stdDeviation=\"4\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.03 0\"/><feBlend mode=\"normal\" in2=\"BackgroundImageFix\" result=\"effect1_dropShadow_1182_2774\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect2_dropShadow_1182_2774\"/><feOffset/><feGaussianBlur stdDeviation=\"12\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.08 0\"/><feBlend mode=\"normal\" in2=\"effect1_dropShadow_1182_2774\" result=\"effect2_dropShadow_1182_2774\"/><feBlend mode=\"normal\" in=\"SourceGraphic\" in2=\"effect2_dropShadow_1182_2774\" result=\"shape\"/></filter><clipPath id=\"bgblur_0_1182_2774_clip_path\" transform=\"translate(-74 -80)\"><path d=\"M82 100C82 93.3726 87.3726 88 94 88H126C132.627 88 138 93.3726 138 100V132C138 138.627 132.627 144 126 144H94C87.3726 144 82 138.627 82 132V100Z\"/></clipPath><linearGradient id=\"paint0_linear_1182_2774\" x1=\"33.2326\" y1=\"53.3796\" x2=\"103.543\" y2=\"119.429\" gradientUnits=\"userSpaceOnUse\"><stop style=\"stop-color:var(--ill-D0D5DD,#D0D5DD)\"/><stop offset=\"0.350715\" style=\"stop-color:var(--ill-WHITE,#fff)\" stop-opacity=\"0\"/></linearGradient><linearGradient id=\"paint1_linear_1182_2774\" x1=\"75.3122\" y1=\"36.8673\" x2=\"163.2\" y2=\"119.428\" gradientUnits=\"userSpaceOnUse\"><stop style=\"stop-color:var(--ill-D0D5DD,#D0D5DD)\"/><stop offset=\"0.350715\" style=\"stop-color:var(--ill-WHITE,#fff)\" stop-opacity=\"0\"/></linearGradient><linearGradient id=\"paint2_linear_1182_2774\" x1=\"136.479\" y1=\"61.6358\" x2=\"198\" y2=\"119.429\" gradientUnits=\"userSpaceOnUse\"><stop style=\"stop-color:var(--ill-D0D5DD,#D0D5DD)\"/><stop offset=\"0.350715\" style=\"stop-color:var(--ill-WHITE,#fff)\" stop-opacity=\"0\"/></linearGradient></defs></svg>","cloud-gray-md":"<svg width=\"180\" height=\"132\" aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 180 132\" fill=\"none\"><circle cx=\"90\" cy=\"68\" r=\"64\" style=\"fill:var(--ill-EAECF0,#EAECF0)\"/><circle cx=\"24\" cy=\"24\" r=\"6\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><circle cx=\"21\" cy=\"116\" r=\"8\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><circle cx=\"164\" cy=\"40\" r=\"8\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><circle cx=\"153\" cy=\"13\" r=\"5\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><g filter=\"url(#filter0_dd_1182_2026)\"><path d=\"M92 20C78.534 20 66.6222 26.6541 59.3733 36.8536C57.0062 36.2954 54.5376 36 52 36C34.3269 36 20 50.3269 20 68C20 85.6731 34.3269 100 52 100H132C147.464 100 160 87.464 160 72C160 56.536 147.464 44 132 44C130.902 44 129.818 44.0633 128.752 44.1863C122.623 29.9596 108.475 20 92 20Z\" style=\"fill:var(--ill-F9FAFB,#F9FAFB)\"/><circle cx=\"52\" cy=\"68\" r=\"32\" fill=\"url(#paint0_linear_1182_2026)\"/><circle cx=\"92\" cy=\"60\" r=\"40\" fill=\"url(#paint1_linear_1182_2026)\"/><circle cx=\"132\" cy=\"72\" r=\"28\" fill=\"url(#paint2_linear_1182_2026)\"/></g><foreignObject x=\"54\" y=\"56\" width=\"72\" height=\"72\"><div xmlns=\"http://www.w3.org/1999/xhtml\" style=\"backdrop-filter:blur(4px);clip-path:url(#bgblur_0_1182_2026_clip_path);height:100%;width:100%\"></div></foreignObject><g data-figma-bg-blur-radius=\"8\"><path d=\"M62 76C62 69.3726 67.3726 64 74 64H106C112.627 64 118 69.3726 118 76V108C118 114.627 112.627 120 106 120H74C67.3726 120 62 114.627 62 108V76Z\" style=\"fill:var(--ill-344054,#344054)\" fill-opacity=\"0.4\"/><path d=\"M100.5 102.5L96.4168 98.4167M99.3333 91.4167C99.3333 96.8935 94.8935 101.333 89.4167 101.333C83.9398 101.333 79.5 96.8935 79.5 91.4167C79.5 85.9398 83.9398 81.5 89.4167 81.5C94.8935 81.5 99.3333 85.9398 99.3333 91.4167Z\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g><defs><filter id=\"filter0_dd_1182_2026\" x=\"0\" y=\"0\" width=\"180\" height=\"120\" filterUnits=\"userSpaceOnUse\" color-interpolation-filters=\"sRGB\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect1_dropShadow_1182_2026\"/><feOffset/><feGaussianBlur stdDeviation=\"4\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.03 0\"/><feBlend mode=\"normal\" in2=\"BackgroundImageFix\" result=\"effect1_dropShadow_1182_2026\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect2_dropShadow_1182_2026\"/><feOffset/><feGaussianBlur stdDeviation=\"12\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.08 0\"/><feBlend mode=\"normal\" in2=\"effect1_dropShadow_1182_2026\" result=\"effect2_dropShadow_1182_2026\"/><feBlend mode=\"normal\" in=\"SourceGraphic\" in2=\"effect2_dropShadow_1182_2026\" result=\"shape\"/></filter><clipPath id=\"bgblur_0_1182_2026_clip_path\" transform=\"translate(-54 -56)\"><path d=\"M62 76C62 69.3726 67.3726 64 74 64H106C112.627 64 118 69.3726 118 76V108C118 114.627 112.627 120 106 120H74C67.3726 120 62 114.627 62 108V76Z\"/></clipPath><linearGradient id=\"paint0_linear_1182_2026\" x1=\"27.4286\" y1=\"46.8571\" x2=\"84\" y2=\"100\" gradientUnits=\"userSpaceOnUse\"><stop style=\"stop-color:var(--ill-D0D5DD,#D0D5DD)\"/><stop offset=\"0.350715\" style=\"stop-color:var(--ill-WHITE,#fff)\" stop-opacity=\"0\"/></linearGradient><linearGradient id=\"paint1_linear_1182_2026\" x1=\"61.2857\" y1=\"33.5714\" x2=\"132\" y2=\"99.9999\" gradientUnits=\"userSpaceOnUse\"><stop style=\"stop-color:var(--ill-D0D5DD,#D0D5DD)\"/><stop offset=\"0.350715\" style=\"stop-color:var(--ill-WHITE,#fff)\" stop-opacity=\"0\"/></linearGradient><linearGradient id=\"paint2_linear_1182_2026\" x1=\"110.5\" y1=\"53.5\" x2=\"160\" y2=\"100\" gradientUnits=\"userSpaceOnUse\"><stop style=\"stop-color:var(--ill-D0D5DD,#D0D5DD)\"/><stop offset=\"0.350715\" style=\"stop-color:var(--ill-WHITE,#fff)\" stop-opacity=\"0\"/></linearGradient></defs></svg>","cloud-gray-sm":"<svg width=\"152\" height=\"122\" aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 152 122\" fill=\"none\"><circle cx=\"76\" cy=\"56\" r=\"52\" style=\"fill:var(--ill-EAECF0,#EAECF0)\"/><g filter=\"url(#filter0_dd_1182_1994)\"><path d=\"M77.6 20C66.8273 20 57.2978 25.3233 51.4987 33.4829C49.605 33.0363 47.6301 32.8 45.6 32.8C31.4615 32.8 20 44.2615 20 58.4C20 72.5385 31.4615 84 45.6 84L109.6 84C121.971 84 132 73.9712 132 61.6C132 49.2288 121.971 39.2 109.6 39.2C108.721 39.2 107.854 39.2506 107.002 39.349C102.098 27.9677 90.7797 20 77.6 20Z\" style=\"fill:var(--ill-F9FAFB,#F9FAFB)\"/><ellipse cx=\"45.6\" cy=\"58.4\" rx=\"25.6\" ry=\"25.6\" fill=\"url(#paint0_linear_1182_1994)\"/><circle cx=\"77.6\" cy=\"52\" r=\"32\" fill=\"url(#paint1_linear_1182_1994)\"/><ellipse cx=\"109.6\" cy=\"61.5999\" rx=\"22.4\" ry=\"22.4\" fill=\"url(#paint2_linear_1182_1994)\"/></g><circle cx=\"21\" cy=\"23\" r=\"5\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><circle cx=\"18\" cy=\"113\" r=\"7\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><circle cx=\"145\" cy=\"39\" r=\"7\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><circle cx=\"134\" cy=\"12\" r=\"4\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><foreignObject x=\"44\" y=\"58\" width=\"64\" height=\"64\"><div xmlns=\"http://www.w3.org/1999/xhtml\" style=\"backdrop-filter:blur(4px);clip-path:url(#bgblur_0_1182_1994_clip_path);height:100%;width:100%\"></div></foreignObject><g data-figma-bg-blur-radius=\"8\"><path d=\"M52 76C52 70.4772 56.4772 66 62 66H90C95.5229 66 100 70.4772 100 76V104C100 109.523 95.5228 114 90 114H62C56.4772 114 52 109.523 52 104V76Z\" style=\"fill:var(--ill-344054,#344054)\" fill-opacity=\"0.4\"/><path d=\"M85 99L81.5001 95.5M84 89.5C84 94.1944 80.1944 98 75.5 98C70.8056 98 67 94.1944 67 89.5C67 84.8056 70.8056 81 75.5 81C80.1944 81 84 84.8056 84 89.5Z\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g><defs><filter id=\"filter0_dd_1182_1994\" x=\"0\" y=\"0\" width=\"152\" height=\"104\" filterUnits=\"userSpaceOnUse\" color-interpolation-filters=\"sRGB\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect1_dropShadow_1182_1994\"/><feOffset/><feGaussianBlur stdDeviation=\"4\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.03 0\"/><feBlend mode=\"normal\" in2=\"BackgroundImageFix\" result=\"effect1_dropShadow_1182_1994\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect2_dropShadow_1182_1994\"/><feOffset/><feGaussianBlur stdDeviation=\"12\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.08 0\"/><feBlend mode=\"normal\" in2=\"effect1_dropShadow_1182_1994\" result=\"effect2_dropShadow_1182_1994\"/><feBlend mode=\"normal\" in=\"SourceGraphic\" in2=\"effect2_dropShadow_1182_1994\" result=\"shape\"/></filter><clipPath id=\"bgblur_0_1182_1994_clip_path\" transform=\"translate(-44 -58)\"><path d=\"M52 76C52 70.4772 56.4772 66 62 66H90C95.5229 66 100 70.4772 100 76V104C100 109.523 95.5228 114 90 114H62C56.4772 114 52 109.523 52 104V76Z\"/></clipPath><linearGradient id=\"paint0_linear_1182_1994\" x1=\"25.9429\" y1=\"41.4858\" x2=\"71.2\" y2=\"84\" gradientUnits=\"userSpaceOnUse\"><stop style=\"stop-color:var(--ill-D0D5DD,#D0D5DD)\"/><stop offset=\"0.350715\" style=\"stop-color:var(--ill-WHITE,#fff)\" stop-opacity=\"0\"/></linearGradient><linearGradient id=\"paint1_linear_1182_1994\" x1=\"53.0286\" y1=\"30.8571\" x2=\"109.6\" y2=\"84\" gradientUnits=\"userSpaceOnUse\"><stop style=\"stop-color:var(--ill-D0D5DD,#D0D5DD)\"/><stop offset=\"0.350715\" style=\"stop-color:var(--ill-WHITE,#fff)\" stop-opacity=\"0\"/></linearGradient><linearGradient id=\"paint2_linear_1182_1994\" x1=\"92.4\" y1=\"46.8\" x2=\"132\" y2=\"83.9999\" gradientUnits=\"userSpaceOnUse\"><stop style=\"stop-color:var(--ill-D0D5DD,#D0D5DD)\"/><stop offset=\"0.350715\" style=\"stop-color:var(--ill-WHITE,#fff)\" stop-opacity=\"0\"/></linearGradient></defs></svg>","cloud-primary-lg":"<svg width=\"220\" height=\"164\" aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 220 164\" fill=\"none\"><circle cx=\"110\" cy=\"84\" r=\"80\" style=\"fill:var(--ill-D9D6FE,#D9D6FE)\"/><circle cx=\"26\" cy=\"24\" r=\"8\" style=\"fill:var(--ill-EBE9FE,#EBE9FE)\"/><circle cx=\"198\" cy=\"130\" r=\"6\" style=\"fill:var(--ill-EBE9FE,#EBE9FE)\"/><circle cx=\"25\" cy=\"142\" r=\"10\" style=\"fill:var(--ill-EBE9FE,#EBE9FE)\"/><circle cx=\"210\" cy=\"50\" r=\"10\" style=\"fill:var(--ill-EBE9FE,#EBE9FE)\"/><circle cx=\"191\" cy=\"15\" r=\"7\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><g filter=\"url(#filter0_dd_1182_2498)\"><path d=\"M113.486 20C96.7495 20 81.9448 28.2701 72.9354 40.9466C69.9934 40.2528 66.9253 39.8857 63.7714 39.8857C41.8063 39.8857 24 57.692 24 79.6571C24 101.622 41.8063 119.429 63.7714 119.429H163.2C182.42 119.429 198 103.848 198 84.6286C198 65.4091 182.42 49.8286 163.2 49.8286C161.835 49.8286 160.488 49.9072 159.164 50.0601C151.546 32.3784 133.961 20 113.486 20Z\" fill-rule=\"evenodd\" clip-rule=\"evenodd\" style=\"fill:var(--ill-F4F3FF,#F4F3FF)\"/><circle cx=\"63.7714\" cy=\"79.6572\" r=\"39.7714\" fill=\"url(#paint0_linear_1182_2498)\"/><circle cx=\"113.486\" cy=\"69.7143\" r=\"49.7143\" fill=\"url(#paint1_linear_1182_2498)\"/><circle cx=\"163.2\" cy=\"84.6286\" r=\"34.8\" fill=\"url(#paint2_linear_1182_2498)\"/></g><foreignObject x=\"74\" y=\"80\" width=\"72\" height=\"72\"><div xmlns=\"http://www.w3.org/1999/xhtml\" style=\"backdrop-filter:blur(4px);clip-path:url(#bgblur_0_1182_2498_clip_path);height:100%;width:100%\"></div></foreignObject><g data-figma-bg-blur-radius=\"8\"><path d=\"M82 100C82 93.3726 87.3726 88 94 88H126C132.627 88 138 93.3726 138 100V132C138 138.627 132.627 144 126 144H94C87.3726 144 82 138.627 82 132V100Z\" style=\"fill:var(--ill-6941C6,#6941C6)\" fill-opacity=\"0.4\"/><path d=\"M120.5 126.5L116.417 122.417M119.333 115.417C119.333 120.893 114.893 125.333 109.417 125.333C103.94 125.333 99.5 120.893 99.5 115.417C99.5 109.94 103.94 105.5 109.417 105.5C114.893 105.5 119.333 109.94 119.333 115.417Z\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g><defs><filter id=\"filter0_dd_1182_2498\" x=\"4\" y=\"0\" width=\"214\" height=\"139.429\" filterUnits=\"userSpaceOnUse\" color-interpolation-filters=\"sRGB\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect1_dropShadow_1182_2498\"/><feOffset/><feGaussianBlur stdDeviation=\"4\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.03 0\"/><feBlend mode=\"normal\" in2=\"BackgroundImageFix\" result=\"effect1_dropShadow_1182_2498\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect2_dropShadow_1182_2498\"/><feOffset/><feGaussianBlur stdDeviation=\"12\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.08 0\"/><feBlend mode=\"normal\" in2=\"effect1_dropShadow_1182_2498\" result=\"effect2_dropShadow_1182_2498\"/><feBlend mode=\"normal\" in=\"SourceGraphic\" in2=\"effect2_dropShadow_1182_2498\" result=\"shape\"/></filter><clipPath id=\"bgblur_0_1182_2498_clip_path\" transform=\"translate(-74 -80)\"><path d=\"M82 100C82 93.3726 87.3726 88 94 88H126C132.627 88 138 93.3726 138 100V132C138 138.627 132.627 144 126 144H94C87.3726 144 82 138.627 82 132V100Z\"/></clipPath><linearGradient id=\"paint0_linear_1182_2498\" x1=\"33.2326\" y1=\"53.3796\" x2=\"103.543\" y2=\"119.429\" gradientUnits=\"userSpaceOnUse\"><stop style=\"stop-color:var(--ill-E9D7FE,#E9D7FE)\"/><stop offset=\"0.350715\" style=\"stop-color:var(--ill-WHITE,#fff)\" stop-opacity=\"0\"/></linearGradient><linearGradient id=\"paint1_linear_1182_2498\" x1=\"75.3122\" y1=\"36.8673\" x2=\"163.2\" y2=\"119.428\" gradientUnits=\"userSpaceOnUse\"><stop style=\"stop-color:var(--ill-E9D7FE,#E9D7FE)\"/><stop offset=\"0.350715\" style=\"stop-color:var(--ill-WHITE,#fff)\" stop-opacity=\"0\"/></linearGradient><linearGradient id=\"paint2_linear_1182_2498\" x1=\"136.479\" y1=\"61.6357\" x2=\"198\" y2=\"119.429\" gradientUnits=\"userSpaceOnUse\"><stop style=\"stop-color:var(--ill-E9D7FE,#E9D7FE)\"/><stop offset=\"0.350715\" style=\"stop-color:var(--ill-WHITE,#fff)\" stop-opacity=\"0\"/></linearGradient></defs></svg>","cloud-primary-md":"<svg width=\"180\" height=\"132\" aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 180 132\" fill=\"none\"><circle cx=\"90\" cy=\"68\" r=\"64\" style=\"fill:var(--ill-D9D6FE,#D9D6FE)\"/><circle cx=\"24\" cy=\"24\" r=\"6\" style=\"fill:var(--ill-EBE9FE,#EBE9FE)\"/><circle cx=\"21\" cy=\"116\" r=\"8\" style=\"fill:var(--ill-EBE9FE,#EBE9FE)\"/><circle cx=\"164\" cy=\"40\" r=\"8\" style=\"fill:var(--ill-EBE9FE,#EBE9FE)\"/><circle cx=\"153\" cy=\"13\" r=\"5\" style=\"fill:var(--ill-EBE9FE,#EBE9FE)\"/><g filter=\"url(#filter0_dd_1182_1077)\"><path d=\"M92 20C78.534 20 66.6222 26.6541 59.3733 36.8536C57.0062 36.2954 54.5376 36 52 36C34.3269 36 20 50.3269 20 68C20 85.6731 34.3269 100 52 100H132C147.464 100 160 87.464 160 72C160 56.536 147.464 44 132 44C130.902 44 129.818 44.0633 128.752 44.1863C122.623 29.9596 108.475 20 92 20Z\" fill-rule=\"evenodd\" clip-rule=\"evenodd\" style=\"fill:var(--ill-F4F3FF,#F4F3FF)\"/><circle cx=\"52\" cy=\"68\" r=\"32\" fill=\"url(#paint0_linear_1182_1077)\"/><circle cx=\"92\" cy=\"60\" r=\"40\" fill=\"url(#paint1_linear_1182_1077)\"/><circle cx=\"132\" cy=\"72\" r=\"28\" fill=\"url(#paint2_linear_1182_1077)\"/></g><foreignObject x=\"54\" y=\"56\" width=\"72\" height=\"72\"><div xmlns=\"http://www.w3.org/1999/xhtml\" style=\"backdrop-filter:blur(4px);clip-path:url(#bgblur_0_1182_1077_clip_path);height:100%;width:100%\"></div></foreignObject><g data-figma-bg-blur-radius=\"8\"><path d=\"M62 76C62 69.3726 67.3726 64 74 64H106C112.627 64 118 69.3726 118 76V108C118 114.627 112.627 120 106 120H74C67.3726 120 62 114.627 62 108V76Z\" style=\"fill:var(--ill-6941C6,#6941C6)\" fill-opacity=\"0.4\"/><path d=\"M100.5 102.5L96.4168 98.4167M99.3333 91.4167C99.3333 96.8935 94.8935 101.333 89.4167 101.333C83.9398 101.333 79.5 96.8935 79.5 91.4167C79.5 85.9398 83.9398 81.5 89.4167 81.5C94.8935 81.5 99.3333 85.9398 99.3333 91.4167Z\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g><defs><filter id=\"filter0_dd_1182_1077\" x=\"0\" y=\"0\" width=\"180\" height=\"120\" filterUnits=\"userSpaceOnUse\" color-interpolation-filters=\"sRGB\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect1_dropShadow_1182_1077\"/><feOffset/><feGaussianBlur stdDeviation=\"4\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.03 0\"/><feBlend mode=\"normal\" in2=\"BackgroundImageFix\" result=\"effect1_dropShadow_1182_1077\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect2_dropShadow_1182_1077\"/><feOffset/><feGaussianBlur stdDeviation=\"12\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.08 0\"/><feBlend mode=\"normal\" in2=\"effect1_dropShadow_1182_1077\" result=\"effect2_dropShadow_1182_1077\"/><feBlend mode=\"normal\" in=\"SourceGraphic\" in2=\"effect2_dropShadow_1182_1077\" result=\"shape\"/></filter><clipPath id=\"bgblur_0_1182_1077_clip_path\" transform=\"translate(-54 -56)\"><path d=\"M62 76C62 69.3726 67.3726 64 74 64H106C112.627 64 118 69.3726 118 76V108C118 114.627 112.627 120 106 120H74C67.3726 120 62 114.627 62 108V76Z\"/></clipPath><linearGradient id=\"paint0_linear_1182_1077\" x1=\"27.4286\" y1=\"46.8571\" x2=\"84\" y2=\"100\" gradientUnits=\"userSpaceOnUse\"><stop style=\"stop-color:var(--ill-E9D7FE,#E9D7FE)\"/><stop offset=\"0.350715\" style=\"stop-color:var(--ill-WHITE,#fff)\" stop-opacity=\"0\"/></linearGradient><linearGradient id=\"paint1_linear_1182_1077\" x1=\"61.2857\" y1=\"33.5714\" x2=\"132\" y2=\"99.9999\" gradientUnits=\"userSpaceOnUse\"><stop style=\"stop-color:var(--ill-E9D7FE,#E9D7FE)\"/><stop offset=\"0.350715\" style=\"stop-color:var(--ill-WHITE,#fff)\" stop-opacity=\"0\"/></linearGradient><linearGradient id=\"paint2_linear_1182_1077\" x1=\"110.5\" y1=\"53.5\" x2=\"160\" y2=\"100\" gradientUnits=\"userSpaceOnUse\"><stop style=\"stop-color:var(--ill-E9D7FE,#E9D7FE)\"/><stop offset=\"0.350715\" style=\"stop-color:var(--ill-WHITE,#fff)\" stop-opacity=\"0\"/></linearGradient></defs></svg>","cloud-primary-sm":"<svg width=\"152\" height=\"122\" aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 152 122\" fill=\"none\"><circle cx=\"76\" cy=\"56\" r=\"52\" style=\"fill:var(--ill-D9D6FE,#D9D6FE)\"/><g filter=\"url(#filter0_dd_1182_1499)\"><path d=\"M77.6 20C66.8273 20 57.2978 25.3233 51.4987 33.4829C49.605 33.0363 47.6301 32.8 45.6 32.8C31.4615 32.8 20 44.2615 20 58.4C20 72.5385 31.4615 84 45.6 84L45.62 84H109.6C121.971 84 132 73.9712 132 61.6C132 49.2288 121.971 39.2 109.6 39.2C108.721 39.2 107.854 39.2506 107.002 39.349C102.098 27.9677 90.7797 20 77.6 20Z\" fill-rule=\"evenodd\" clip-rule=\"evenodd\" style=\"fill:var(--ill-F4F3FF,#F4F3FF)\"/><ellipse cx=\"45.6\" cy=\"58.4\" rx=\"25.6\" ry=\"25.6\" fill=\"url(#paint0_linear_1182_1499)\"/><circle cx=\"77.6\" cy=\"52\" r=\"32\" fill=\"url(#paint1_linear_1182_1499)\"/><ellipse cx=\"109.6\" cy=\"61.6\" rx=\"22.4\" ry=\"22.4\" fill=\"url(#paint2_linear_1182_1499)\"/></g><circle cx=\"21\" cy=\"23\" r=\"5\" style=\"fill:var(--ill-EBE9FE,#EBE9FE)\"/><circle cx=\"18\" cy=\"113\" r=\"7\" style=\"fill:var(--ill-EBE9FE,#EBE9FE)\"/><circle cx=\"145\" cy=\"39\" r=\"7\" style=\"fill:var(--ill-EBE9FE,#EBE9FE)\"/><circle cx=\"134\" cy=\"12\" r=\"4\" style=\"fill:var(--ill-EBE9FE,#EBE9FE)\"/><foreignObject x=\"44\" y=\"58\" width=\"64\" height=\"64\"><div xmlns=\"http://www.w3.org/1999/xhtml\" style=\"backdrop-filter:blur(4px);clip-path:url(#bgblur_0_1182_1499_clip_path);height:100%;width:100%\"></div></foreignObject><g data-figma-bg-blur-radius=\"8\"><path d=\"M52 76C52 70.4772 56.4772 66 62 66H90C95.5229 66 100 70.4772 100 76V104C100 109.523 95.5228 114 90 114H62C56.4772 114 52 109.523 52 104V76Z\" style=\"fill:var(--ill-6941C6,#6941C6)\" fill-opacity=\"0.4\"/><path d=\"M85 99L81.5001 95.5M84 89.5C84 94.1944 80.1944 98 75.5 98C70.8056 98 67 94.1944 67 89.5C67 84.8056 70.8056 81 75.5 81C80.1944 81 84 84.8056 84 89.5Z\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g><defs><filter id=\"filter0_dd_1182_1499\" x=\"0\" y=\"0\" width=\"152\" height=\"104\" filterUnits=\"userSpaceOnUse\" color-interpolation-filters=\"sRGB\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect1_dropShadow_1182_1499\"/><feOffset/><feGaussianBlur stdDeviation=\"4\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.03 0\"/><feBlend mode=\"normal\" in2=\"BackgroundImageFix\" result=\"effect1_dropShadow_1182_1499\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect2_dropShadow_1182_1499\"/><feOffset/><feGaussianBlur stdDeviation=\"12\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.08 0\"/><feBlend mode=\"normal\" in2=\"effect1_dropShadow_1182_1499\" result=\"effect2_dropShadow_1182_1499\"/><feBlend mode=\"normal\" in=\"SourceGraphic\" in2=\"effect2_dropShadow_1182_1499\" result=\"shape\"/></filter><clipPath id=\"bgblur_0_1182_1499_clip_path\" transform=\"translate(-44 -58)\"><path d=\"M52 76C52 70.4772 56.4772 66 62 66H90C95.5229 66 100 70.4772 100 76V104C100 109.523 95.5228 114 90 114H62C56.4772 114 52 109.523 52 104V76Z\"/></clipPath><linearGradient id=\"paint0_linear_1182_1499\" x1=\"25.9429\" y1=\"41.4857\" x2=\"71.2\" y2=\"83.9999\" gradientUnits=\"userSpaceOnUse\"><stop style=\"stop-color:var(--ill-E9D7FE,#E9D7FE)\"/><stop offset=\"0.350715\" style=\"stop-color:var(--ill-WHITE,#fff)\" stop-opacity=\"0\"/></linearGradient><linearGradient id=\"paint1_linear_1182_1499\" x1=\"53.0286\" y1=\"30.8571\" x2=\"109.6\" y2=\"84\" gradientUnits=\"userSpaceOnUse\"><stop style=\"stop-color:var(--ill-E9D7FE,#E9D7FE)\"/><stop offset=\"0.350715\" style=\"stop-color:var(--ill-WHITE,#fff)\" stop-opacity=\"0\"/></linearGradient><linearGradient id=\"paint2_linear_1182_1499\" x1=\"92.4\" y1=\"46.8\" x2=\"132\" y2=\"84\" gradientUnits=\"userSpaceOnUse\"><stop style=\"stop-color:var(--ill-E9D7FE,#E9D7FE)\"/><stop offset=\"0.350715\" style=\"stop-color:var(--ill-WHITE,#fff)\" stop-opacity=\"0\"/></linearGradient></defs></svg>","credit-card-gray-lg":"<svg width=\"220\" height=\"160\" aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 220 160\" fill=\"none\"><circle cx=\"110\" cy=\"80\" r=\"80\" style=\"fill:var(--ill-EAECF0,#EAECF0)\"/><circle cx=\"18\" cy=\"12\" r=\"8\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><circle cx=\"198\" cy=\"142\" r=\"6\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><circle cx=\"25\" cy=\"138\" r=\"10\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><circle cx=\"210\" cy=\"46\" r=\"10\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><circle cx=\"191\" cy=\"11\" r=\"7\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><g filter=\"url(#filter0_dd_1182_2759)\"><path d=\"M27 28C27 24.6863 29.6863 22 33 22H187C190.314 22 193 24.6863 193 28V120C193 123.314 190.314 126 187 126H33C29.6863 126 27 123.314 27 120V28Z\" fill=\"url(#paint0_linear_1182_2759)\"/><path d=\"M41.0698 48.186C41.0698 47.0815 41.9653 46.186 43.0698 46.186H68.0931C69.1977 46.186 70.0931 47.0815 70.0931 48.186V65.9535C70.0931 67.058 69.1977 67.9535 68.0931 67.9535H43.0698C41.9653 67.9535 41.0698 67.058 41.0698 65.9535V48.186Z\" style=\"fill:var(--ill-D0D5DD,#D0D5DD)\"/><circle cx=\"166.837\" cy=\"53.4419\" r=\"12.093\" style=\"fill:var(--ill-98A2B3,#98A2B3)\"/><circle cx=\"152.325\" cy=\"53.4419\" r=\"12.093\" style=\"fill:var(--ill-D0D5DD,#D0D5DD)\"/><path d=\"M41.0698 110.279C41.0698 108.943 42.1527 107.86 43.4884 107.86H67.6745C69.0102 107.86 70.0931 108.943 70.0931 110.279C70.0931 111.615 69.0102 112.698 67.6745 112.698H43.4884C42.1527 112.698 41.0698 111.615 41.0698 110.279Z\" style=\"fill:var(--ill-D0D5DD,#D0D5DD)\"/><path d=\"M77.3489 110.279C77.3489 108.943 78.4317 107.86 79.7675 107.86H103.954C105.289 107.86 106.372 108.943 106.372 110.279C106.372 111.615 105.289 112.698 103.954 112.698H79.7675C78.4317 112.698 77.3489 111.615 77.3489 110.279Z\" style=\"fill:var(--ill-D0D5DD,#D0D5DD)\"/><path d=\"M113.628 110.279C113.628 108.943 114.711 107.86 116.047 107.86H140.233C141.568 107.86 142.651 108.943 142.651 110.279C142.651 111.615 141.568 112.698 140.233 112.698H116.047C114.711 112.698 113.628 111.615 113.628 110.279Z\" style=\"fill:var(--ill-D0D5DD,#D0D5DD)\"/><path d=\"M149.907 110.279C149.907 108.943 150.99 107.86 152.326 107.86H176.512C177.847 107.86 178.93 108.943 178.93 110.279C178.93 111.615 177.847 112.698 176.512 112.698H152.326C150.99 112.698 149.907 111.615 149.907 110.279Z\" style=\"fill:var(--ill-D0D5DD,#D0D5DD)\"/></g><foreignObject x=\"74\" y=\"84\" width=\"72\" height=\"72\"><div xmlns=\"http://www.w3.org/1999/xhtml\" style=\"backdrop-filter:blur(4px);clip-path:url(#bgblur_0_1182_2759_clip_path);height:100%;width:100%\"></div></foreignObject><g data-figma-bg-blur-radius=\"8\"><path d=\"M82 104C82 97.3726 87.3726 92 94 92H126C132.627 92 138 97.3726 138 104V136C138 142.627 132.627 148 126 148H94C87.3726 148 82 142.627 82 136V104Z\" style=\"fill:var(--ill-344054,#344054)\" fill-opacity=\"0.4\"/><path d=\"M110 115.333V120M110 124.667H110.012M121.667 120C121.667 126.443 116.443 131.667 110 131.667C103.557 131.667 98.3333 126.443 98.3333 120C98.3333 113.557 103.557 108.333 110 108.333C116.443 108.333 121.667 113.557 121.667 120Z\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g><defs><filter id=\"filter0_dd_1182_2759\" x=\"7\" y=\"2\" width=\"206\" height=\"144\" filterUnits=\"userSpaceOnUse\" color-interpolation-filters=\"sRGB\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect1_dropShadow_1182_2759\"/><feOffset/><feGaussianBlur stdDeviation=\"4\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.03 0\"/><feBlend mode=\"normal\" in2=\"BackgroundImageFix\" result=\"effect1_dropShadow_1182_2759\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect2_dropShadow_1182_2759\"/><feOffset/><feGaussianBlur stdDeviation=\"12\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.08 0\"/><feBlend mode=\"normal\" in2=\"effect1_dropShadow_1182_2759\" result=\"effect2_dropShadow_1182_2759\"/><feBlend mode=\"normal\" in=\"SourceGraphic\" in2=\"effect2_dropShadow_1182_2759\" result=\"shape\"/></filter><clipPath id=\"bgblur_0_1182_2759_clip_path\" transform=\"translate(-74 -84)\"><path d=\"M82 104C82 97.3726 87.3726 92 94 92H126C132.627 92 138 97.3726 138 104V136C138 142.627 132.627 148 126 148H94C87.3726 148 82 142.627 82 136V104Z\"/></clipPath><linearGradient id=\"paint0_linear_1182_2759\" x1=\"32.7809\" y1=\"124.769\" x2=\"29.758\" y2=\"29.5842\" gradientUnits=\"userSpaceOnUse\"><stop style=\"stop-color:var(--ill-E4E7EC,#E4E7EC)\"/><stop offset=\"1\" style=\"stop-color:var(--ill-F9FAFB,#F9FAFB)\"/></linearGradient></defs></svg>","credit-card-gray-md":"<svg width=\"178\" height=\"138\" aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 178 138\" fill=\"none\"><circle cx=\"89\" cy=\"68\" r=\"64\" style=\"fill:var(--ill-EAECF0,#EAECF0)\"/><circle cx=\"23\" cy=\"10\" r=\"6\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><circle cx=\"20\" cy=\"116\" r=\"8\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><circle cx=\"163\" cy=\"40\" r=\"8\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><circle cx=\"152\" cy=\"13\" r=\"5\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><g filter=\"url(#filter0_dd_1182_1980)\"><path d=\"M20 26C20 22.6863 22.6863 20 26 20H152C155.314 20 158 22.6863 158 26V100C158 103.314 155.314 106 152 106H26C22.6863 106 20 103.314 20 100V26Z\" fill=\"url(#paint0_linear_1182_1980)\"/><path d=\"M32 42C32 40.8954 32.8954 40 34 40H54C55.1046 40 56 40.8954 56 42V56C56 57.1046 55.1046 58 54 58H34C32.8954 58 32 57.1046 32 56V42Z\" style=\"fill:var(--ill-D0D5DD,#D0D5DD)\"/><circle cx=\"136\" cy=\"46\" r=\"10\" style=\"fill:var(--ill-98A2B3,#98A2B3)\"/><circle cx=\"124\" cy=\"46\" r=\"10\" style=\"fill:var(--ill-D0D5DD,#D0D5DD)\"/><path d=\"M32 93C32 91.8954 32.8954 91 34 91H54C55.1046 91 56 91.8954 56 93C56 94.1046 55.1046 95 54 95H34C32.8954 95 32 94.1046 32 93Z\" style=\"fill:var(--ill-D0D5DD,#D0D5DD)\"/><path d=\"M62 93C62 91.8954 62.8954 91 64 91H84C85.1046 91 86 91.8954 86 93C86 94.1046 85.1046 95 84 95H64C62.8954 95 62 94.1046 62 93Z\" style=\"fill:var(--ill-D0D5DD,#D0D5DD)\"/><path d=\"M92 93C92 91.8954 92.8954 91 94 91H114C115.105 91 116 91.8954 116 93C116 94.1046 115.105 95 114 95H94C92.8954 95 92 94.1046 92 93Z\" style=\"fill:var(--ill-D0D5DD,#D0D5DD)\"/><path d=\"M122 93C122 91.8954 122.895 91 124 91H144C145.105 91 146 91.8954 146 93C146 94.1046 145.105 95 144 95H124C122.895 95 122 94.1046 122 93Z\" style=\"fill:var(--ill-D0D5DD,#D0D5DD)\"/></g><foreignObject x=\"53\" y=\"74\" width=\"72\" height=\"72\"><div xmlns=\"http://www.w3.org/1999/xhtml\" style=\"backdrop-filter:blur(4px);clip-path:url(#bgblur_0_1182_1980_clip_path);height:100%;width:100%\"></div></foreignObject><g data-figma-bg-blur-radius=\"8\"><path d=\"M61 94C61 87.3726 66.3726 82 73 82H105C111.627 82 117 87.3726 117 94V126C117 132.627 111.627 138 105 138H73C66.3726 138 61 132.627 61 126V94Z\" style=\"fill:var(--ill-344054,#344054)\" fill-opacity=\"0.4\"/><path d=\"M89 105.333V110M89 114.667H89.0117M100.667 110C100.667 116.443 95.4433 121.667 89 121.667C82.5567 121.667 77.3333 116.443 77.3333 110C77.3333 103.557 82.5567 98.3333 89 98.3333C95.4433 98.3333 100.667 103.557 100.667 110Z\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g><defs><filter id=\"filter0_dd_1182_1980\" x=\"0\" y=\"0\" width=\"178\" height=\"126\" filterUnits=\"userSpaceOnUse\" color-interpolation-filters=\"sRGB\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect1_dropShadow_1182_1980\"/><feOffset/><feGaussianBlur stdDeviation=\"4\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.03 0\"/><feBlend mode=\"normal\" in2=\"BackgroundImageFix\" result=\"effect1_dropShadow_1182_1980\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect2_dropShadow_1182_1980\"/><feOffset/><feGaussianBlur stdDeviation=\"12\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.08 0\"/><feBlend mode=\"normal\" in2=\"effect1_dropShadow_1182_1980\" result=\"effect2_dropShadow_1182_1980\"/><feBlend mode=\"normal\" in=\"SourceGraphic\" in2=\"effect2_dropShadow_1182_1980\" result=\"shape\"/></filter><clipPath id=\"bgblur_0_1182_1980_clip_path\" transform=\"translate(-53 -74)\"><path d=\"M61 94C61 87.3726 66.3726 82 73 82H105C111.627 82 117 87.3726 117 94V126C117 132.627 111.627 138 105 138H73C66.3726 138 61 132.627 61 126V94Z\"/></clipPath><linearGradient id=\"paint0_linear_1182_1980\" x1=\"24.8058\" y1=\"104.982\" x2=\"22.3193\" y2=\"26.2707\" gradientUnits=\"userSpaceOnUse\"><stop style=\"stop-color:var(--ill-E4E7EC,#E4E7EC)\"/><stop offset=\"1\" style=\"stop-color:var(--ill-F9FAFB,#F9FAFB)\"/></linearGradient></defs></svg>","credit-card-gray-sm":"<svg width=\"152\" height=\"118\" aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 152 118\" fill=\"none\"><circle cx=\"76\" cy=\"52\" r=\"52\" style=\"fill:var(--ill-EAECF0,#EAECF0)\"/><g filter=\"url(#filter0_dd_1182_1966)\"><path d=\"M18 18C18 14.6863 20.6863 12 24 12H127C130.314 12 133 14.6863 133 18V78C133 81.3137 130.314 84 127 84H24C20.6863 84 18 81.3137 18 78V18Z\" fill=\"url(#paint0_linear_1182_1966)\"/><path d=\"M28 28C28 26.8954 28.8954 26 30 26H46C47.1046 26 48 26.8954 48 28V39C48 40.1046 47.1046 41 46 41H30C28.8954 41 28 40.1046 28 39V28Z\" style=\"fill:var(--ill-D0D5DD,#D0D5DD)\"/><circle cx=\"114.667\" cy=\"32.3333\" r=\"8.33333\" style=\"fill:var(--ill-98A2B3,#98A2B3)\"/><circle cx=\"104.667\" cy=\"32.3333\" r=\"8.33333\" style=\"fill:var(--ill-D0D5DD,#D0D5DD)\"/><path d=\"M28 73.6667C28 72.7462 28.7462 72 29.6667 72H46.3333C47.2538 72 48 72.7462 48 73.6667C48 74.5871 47.2538 75.3333 46.3333 75.3333H29.6667C28.7462 75.3333 28 74.5871 28 73.6667Z\" style=\"fill:var(--ill-D0D5DD,#D0D5DD)\"/><path d=\"M53 73.6667C53 72.7462 53.7462 72 54.6667 72H71.3333C72.2538 72 73 72.7462 73 73.6667C73 74.5871 72.2538 75.3333 71.3333 75.3333H54.6667C53.7462 75.3333 53 74.5871 53 73.6667Z\" style=\"fill:var(--ill-D0D5DD,#D0D5DD)\"/><path d=\"M78 73.6667C78 72.7462 78.7462 72 79.6667 72H96.3333C97.2538 72 98 72.7462 98 73.6667C98 74.5871 97.2538 75.3333 96.3333 75.3333H79.6667C78.7462 75.3333 78 74.5871 78 73.6667Z\" style=\"fill:var(--ill-D0D5DD,#D0D5DD)\"/><path d=\"M103 73.6667C103 72.7462 103.746 72 104.667 72H121.333C122.254 72 123 72.7462 123 73.6667C123 74.5871 122.254 75.3333 121.333 75.3333H104.667C103.746 75.3333 103 74.5871 103 73.6667Z\" style=\"fill:var(--ill-D0D5DD,#D0D5DD)\"/></g><circle cx=\"21\" cy=\"5\" r=\"5\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><circle cx=\"18\" cy=\"109\" r=\"7\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><circle cx=\"145\" cy=\"35\" r=\"7\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><circle cx=\"134\" cy=\"8\" r=\"4\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><foreignObject x=\"44\" y=\"62\" width=\"64\" height=\"64\"><div xmlns=\"http://www.w3.org/1999/xhtml\" style=\"backdrop-filter:blur(4px);clip-path:url(#bgblur_0_1182_1966_clip_path);height:100%;width:100%\"></div></foreignObject><g data-figma-bg-blur-radius=\"8\"><path d=\"M52 80C52 74.4772 56.4772 70 62 70H90C95.5229 70 100 74.4772 100 80V108C100 113.523 95.5228 118 90 118H62C56.4772 118 52 113.523 52 108V80Z\" style=\"fill:var(--ill-344054,#344054)\" fill-opacity=\"0.4\"/><path d=\"M76 90V94M76 98H76.01M86 94C86 99.5228 81.5228 104 76 104C70.4772 104 66 99.5228 66 94C66 88.4772 70.4772 84 76 84C81.5228 84 86 88.4772 86 94Z\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g><defs><filter id=\"filter0_dd_1182_1966\" x=\"1.33333\" y=\"12\" width=\"148.333\" height=\"105.333\" filterUnits=\"userSpaceOnUse\" color-interpolation-filters=\"sRGB\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"3.33333\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect1_dropShadow_1182_1966\"/><feOffset dy=\"6.66667\"/><feGaussianBlur stdDeviation=\"3.33333\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.04 0\"/><feBlend mode=\"normal\" in2=\"BackgroundImageFix\" result=\"effect1_dropShadow_1182_1966\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"3.33333\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect2_dropShadow_1182_1966\"/><feOffset dy=\"16.6667\"/><feGaussianBlur stdDeviation=\"10\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.1 0\"/><feBlend mode=\"normal\" in2=\"effect1_dropShadow_1182_1966\" result=\"effect2_dropShadow_1182_1966\"/><feBlend mode=\"normal\" in=\"SourceGraphic\" in2=\"effect2_dropShadow_1182_1966\" result=\"shape\"/></filter><clipPath id=\"bgblur_0_1182_1966_clip_path\" transform=\"translate(-44 -62)\"><path d=\"M52 80C52 74.4772 56.4772 70 62 70H90C95.5229 70 100 74.4772 100 80V108C100 113.523 95.5228 118 90 118H62C56.4772 118 52 113.523 52 108V80Z\"/></clipPath><linearGradient id=\"paint0_linear_1182_1966\" x1=\"22.0049\" y1=\"83.1477\" x2=\"19.9135\" y2=\"17.2505\" gradientUnits=\"userSpaceOnUse\"><stop style=\"stop-color:var(--ill-E4E7EC,#E4E7EC)\"/><stop offset=\"1\" style=\"stop-color:var(--ill-F9FAFB,#F9FAFB)\"/></linearGradient></defs></svg>","credit-card-primary-lg":"<svg width=\"220\" height=\"160\" aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 220 160\" fill=\"none\"><circle cx=\"110\" cy=\"80\" r=\"80\" style=\"fill:var(--ill-D9D6FE,#D9D6FE)\"/><circle cx=\"18\" cy=\"12\" r=\"8\" style=\"fill:var(--ill-EBE9FE,#EBE9FE)\"/><circle cx=\"198\" cy=\"142\" r=\"6\" style=\"fill:var(--ill-EBE9FE,#EBE9FE)\"/><circle cx=\"25\" cy=\"138\" r=\"10\" style=\"fill:var(--ill-EBE9FE,#EBE9FE)\"/><circle cx=\"210\" cy=\"46\" r=\"10\" style=\"fill:var(--ill-EBE9FE,#EBE9FE)\"/><circle cx=\"191\" cy=\"11\" r=\"7\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><g filter=\"url(#filter0_dd_1182_2628)\"><rect x=\"27\" y=\"22\" width=\"166\" height=\"104\" rx=\"7.25581\" fill=\"url(#paint0_linear_1182_2628)\"/><rect x=\"41.0698\" y=\"46.186\" width=\"29.0233\" height=\"21.7674\" rx=\"2.4186\" style=\"fill:var(--ill-BDB4FE,#BDB4FE)\"/><circle cx=\"166.837\" cy=\"53.4419\" r=\"12.093\" style=\"fill:var(--ill-9B8AFB,#9B8AFB)\"/><circle cx=\"152.325\" cy=\"53.4419\" r=\"12.093\" style=\"fill:var(--ill-BDB4FE,#BDB4FE)\"/><path d=\"M41.0698 110.279C41.0698 108.943 42.1527 107.86 43.4884 107.86H67.6745C69.0102 107.86 70.0931 108.943 70.0931 110.279C70.0931 111.615 69.0102 112.698 67.6745 112.698H43.4884C42.1527 112.698 41.0698 111.615 41.0698 110.279Z\" style=\"fill:var(--ill-BDB4FE,#BDB4FE)\"/><path d=\"M77.3489 110.279C77.3489 108.943 78.4317 107.86 79.7675 107.86H103.954C105.289 107.86 106.372 108.943 106.372 110.279C106.372 111.615 105.289 112.698 103.954 112.698H79.7675C78.4317 112.698 77.3489 111.615 77.3489 110.279Z\" style=\"fill:var(--ill-BDB4FE,#BDB4FE)\"/><path d=\"M113.628 110.279C113.628 108.943 114.711 107.86 116.047 107.86H140.233C141.568 107.86 142.651 108.943 142.651 110.279C142.651 111.615 141.568 112.698 140.233 112.698H116.047C114.711 112.698 113.628 111.615 113.628 110.279Z\" style=\"fill:var(--ill-BDB4FE,#BDB4FE)\"/><path d=\"M149.907 110.279C149.907 108.943 150.99 107.86 152.326 107.86H176.512C177.847 107.86 178.93 108.943 178.93 110.279C178.93 111.615 177.847 112.698 176.512 112.698H152.326C150.99 112.698 149.907 111.615 149.907 110.279Z\" style=\"fill:var(--ill-BDB4FE,#BDB4FE)\"/></g><foreignObject x=\"74\" y=\"84\" width=\"72\" height=\"72\"><div xmlns=\"http://www.w3.org/1999/xhtml\" style=\"backdrop-filter:blur(4px);clip-path:url(#bgblur_0_1182_2628_clip_path);height:100%;width:100%\"></div></foreignObject><g data-figma-bg-blur-radius=\"8\"><path d=\"M82 104C82 97.3726 87.3726 92 94 92H126C132.627 92 138 97.3726 138 104V136C138 142.627 132.627 148 126 148H94C87.3726 148 82 142.627 82 136V104Z\" style=\"fill:var(--ill-6941C6,#6941C6)\" fill-opacity=\"0.4\"/><path d=\"M110 115.333V120M110 124.667H110.012M121.667 120C121.667 126.443 116.443 131.667 110 131.667C103.557 131.667 98.3333 126.443 98.3333 120C98.3333 113.557 103.557 108.333 110 108.333C116.443 108.333 121.667 113.557 121.667 120Z\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g><defs><filter id=\"filter0_dd_1182_2628\" x=\"7\" y=\"2\" width=\"206\" height=\"144\" filterUnits=\"userSpaceOnUse\" color-interpolation-filters=\"sRGB\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect1_dropShadow_1182_2628\"/><feOffset/><feGaussianBlur stdDeviation=\"4\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.03 0\"/><feBlend mode=\"normal\" in2=\"BackgroundImageFix\" result=\"effect1_dropShadow_1182_2628\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect2_dropShadow_1182_2628\"/><feOffset/><feGaussianBlur stdDeviation=\"12\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.08 0\"/><feBlend mode=\"normal\" in2=\"effect1_dropShadow_1182_2628\" result=\"effect2_dropShadow_1182_2628\"/><feBlend mode=\"normal\" in=\"SourceGraphic\" in2=\"effect2_dropShadow_1182_2628\" result=\"shape\"/></filter><clipPath id=\"bgblur_0_1182_2628_clip_path\" transform=\"translate(-74 -84)\"><path d=\"M82 104C82 97.3726 87.3726 92 94 92H126C132.627 92 138 97.3726 138 104V136C138 142.627 132.627 148 126 148H94C87.3726 148 82 142.627 82 136V104Z\"/></clipPath><linearGradient id=\"paint0_linear_1182_2628\" x1=\"32.7809\" y1=\"124.769\" x2=\"29.758\" y2=\"29.5842\" gradientUnits=\"userSpaceOnUse\"><stop style=\"stop-color:var(--ill-E9D7FE,#E9D7FE)\"/><stop offset=\"1\" style=\"stop-color:var(--ill-F4EBFF,#F4EBFF)\"/></linearGradient></defs></svg>","credit-card-primary-md":"<svg width=\"178\" height=\"138\" aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 178 138\" fill=\"none\"><circle cx=\"89\" cy=\"68\" r=\"64\" style=\"fill:var(--ill-D9D6FE,#D9D6FE)\"/><circle cx=\"23\" cy=\"10\" r=\"6\" style=\"fill:var(--ill-EBE9FE,#EBE9FE)\"/><circle cx=\"20\" cy=\"116\" r=\"8\" style=\"fill:var(--ill-EBE9FE,#EBE9FE)\"/><circle cx=\"163\" cy=\"40\" r=\"8\" style=\"fill:var(--ill-EBE9FE,#EBE9FE)\"/><circle cx=\"152\" cy=\"13\" r=\"5\" style=\"fill:var(--ill-EBE9FE,#EBE9FE)\"/><g filter=\"url(#filter0_dd_1182_1083)\"><path d=\"M20 26C20 22.6863 22.6863 20 26 20H152C155.314 20 158 22.6863 158 26V100C158 103.314 155.314 106 152 106H26C22.6863 106 20 103.314 20 100V26Z\" fill=\"url(#paint0_linear_1182_1083)\"/><path d=\"M32 42C32 40.8954 32.8954 40 34 40H54C55.1046 40 56 40.8954 56 42V56C56 57.1046 55.1046 58 54 58H34C32.8954 58 32 57.1046 32 56V42Z\" style=\"fill:var(--ill-BDB4FE,#BDB4FE)\"/><circle cx=\"136\" cy=\"46\" r=\"10\" style=\"fill:var(--ill-9B8AFB,#9B8AFB)\"/><circle cx=\"124\" cy=\"46\" r=\"10\" style=\"fill:var(--ill-BDB4FE,#BDB4FE)\"/><path d=\"M32 93C32 91.8954 32.8954 91 34 91H54C55.1046 91 56 91.8954 56 93C56 94.1046 55.1046 95 54 95H34C32.8954 95 32 94.1046 32 93Z\" style=\"fill:var(--ill-BDB4FE,#BDB4FE)\"/><path d=\"M62 93C62 91.8954 62.8954 91 64 91H84C85.1046 91 86 91.8954 86 93C86 94.1046 85.1046 95 84 95H64C62.8954 95 62 94.1046 62 93Z\" style=\"fill:var(--ill-BDB4FE,#BDB4FE)\"/><path d=\"M92 93C92 91.8954 92.8954 91 94 91H114C115.105 91 116 91.8954 116 93C116 94.1046 115.105 95 114 95H94C92.8954 95 92 94.1046 92 93Z\" style=\"fill:var(--ill-BDB4FE,#BDB4FE)\"/><path d=\"M122 93C122 91.8954 122.895 91 124 91H144C145.105 91 146 91.8954 146 93C146 94.1046 145.105 95 144 95H124C122.895 95 122 94.1046 122 93Z\" style=\"fill:var(--ill-BDB4FE,#BDB4FE)\"/></g><foreignObject x=\"53\" y=\"74\" width=\"72\" height=\"72\"><div xmlns=\"http://www.w3.org/1999/xhtml\" style=\"backdrop-filter:blur(4px);clip-path:url(#bgblur_0_1182_1083_clip_path);height:100%;width:100%\"></div></foreignObject><g data-figma-bg-blur-radius=\"8\"><path d=\"M61 94C61 87.3726 66.3726 82 73 82H105C111.627 82 117 87.3726 117 94V126C117 132.627 111.627 138 105 138H73C66.3726 138 61 132.627 61 126V94Z\" style=\"fill:var(--ill-6941C6,#6941C6)\" fill-opacity=\"0.4\"/><path d=\"M89 105.333V110M89 114.667H89.0117M100.667 110C100.667 116.443 95.4433 121.667 89 121.667C82.5567 121.667 77.3333 116.443 77.3333 110C77.3333 103.557 82.5567 98.3334 89 98.3334C95.4433 98.3334 100.667 103.557 100.667 110Z\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g><defs><filter id=\"filter0_dd_1182_1083\" x=\"0\" y=\"0\" width=\"178\" height=\"126\" filterUnits=\"userSpaceOnUse\" color-interpolation-filters=\"sRGB\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect1_dropShadow_1182_1083\"/><feOffset/><feGaussianBlur stdDeviation=\"4\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.03 0\"/><feBlend mode=\"normal\" in2=\"BackgroundImageFix\" result=\"effect1_dropShadow_1182_1083\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect2_dropShadow_1182_1083\"/><feOffset/><feGaussianBlur stdDeviation=\"12\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.08 0\"/><feBlend mode=\"normal\" in2=\"effect1_dropShadow_1182_1083\" result=\"effect2_dropShadow_1182_1083\"/><feBlend mode=\"normal\" in=\"SourceGraphic\" in2=\"effect2_dropShadow_1182_1083\" result=\"shape\"/></filter><clipPath id=\"bgblur_0_1182_1083_clip_path\" transform=\"translate(-53 -74)\"><path d=\"M61 94C61 87.3726 66.3726 82 73 82H105C111.627 82 117 87.3726 117 94V126C117 132.627 111.627 138 105 138H73C66.3726 138 61 132.627 61 126V94Z\"/></clipPath><linearGradient id=\"paint0_linear_1182_1083\" x1=\"24.8058\" y1=\"104.982\" x2=\"22.3193\" y2=\"26.2707\" gradientUnits=\"userSpaceOnUse\"><stop style=\"stop-color:var(--ill-E9D7FE,#E9D7FE)\"/><stop offset=\"1\" style=\"stop-color:var(--ill-F4EBFF,#F4EBFF)\"/></linearGradient></defs></svg>","credit-card-primary-sm":"<svg width=\"152\" height=\"118\" aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 152 118\" fill=\"none\"><circle cx=\"76\" cy=\"52\" r=\"52\" style=\"fill:var(--ill-D9D6FE,#D9D6FE)\"/><g filter=\"url(#filter0_dd_1182_1744)\"><rect x=\"18\" y=\"12\" width=\"115\" height=\"72\" rx=\"5\" fill=\"url(#paint0_linear_1182_1744)\"/><rect x=\"28\" y=\"26\" width=\"20\" height=\"15\" rx=\"1.66667\" style=\"fill:var(--ill-BDB4FE,#BDB4FE)\"/><circle cx=\"114.667\" cy=\"32.3335\" r=\"8.33333\" style=\"fill:var(--ill-9B8AFB,#9B8AFB)\"/><circle cx=\"104.667\" cy=\"32.3333\" r=\"8.33333\" style=\"fill:var(--ill-BDB4FE,#BDB4FE)\"/><path d=\"M28 73.6667C28 72.7462 28.7462 72 29.6667 72H46.3333C47.2538 72 48 72.7462 48 73.6667C48 74.5871 47.2538 75.3333 46.3333 75.3333H29.6667C28.7462 75.3333 28 74.5871 28 73.6667Z\" style=\"fill:var(--ill-BDB4FE,#BDB4FE)\"/><path d=\"M53 73.6667C53 72.7462 53.7462 72 54.6667 72H71.3333C72.2538 72 73 72.7462 73 73.6667C73 74.5871 72.2538 75.3333 71.3333 75.3333H54.6667C53.7462 75.3333 53 74.5871 53 73.6667Z\" style=\"fill:var(--ill-BDB4FE,#BDB4FE)\"/><path d=\"M78 73.6667C78 72.7462 78.7462 72 79.6667 72H96.3333C97.2538 72 98 72.7462 98 73.6667C98 74.5871 97.2538 75.3333 96.3333 75.3333H79.6667C78.7462 75.3333 78 74.5871 78 73.6667Z\" style=\"fill:var(--ill-BDB4FE,#BDB4FE)\"/><path d=\"M103 73.6667C103 72.7462 103.746 72 104.667 72H121.333C122.254 72 123 72.7462 123 73.6667C123 74.5871 122.254 75.3333 121.333 75.3333H104.667C103.746 75.3333 103 74.5871 103 73.6667Z\" style=\"fill:var(--ill-BDB4FE,#BDB4FE)\"/></g><circle cx=\"21\" cy=\"5\" r=\"5\" style=\"fill:var(--ill-EBE9FE,#EBE9FE)\"/><circle cx=\"18\" cy=\"109\" r=\"7\" style=\"fill:var(--ill-EBE9FE,#EBE9FE)\"/><circle cx=\"145\" cy=\"35\" r=\"7\" style=\"fill:var(--ill-EBE9FE,#EBE9FE)\"/><circle cx=\"134\" cy=\"8\" r=\"4\" style=\"fill:var(--ill-EBE9FE,#EBE9FE)\"/><foreignObject x=\"44\" y=\"62\" width=\"64\" height=\"64\"><div xmlns=\"http://www.w3.org/1999/xhtml\" style=\"backdrop-filter:blur(4px);clip-path:url(#bgblur_0_1182_1744_clip_path);height:100%;width:100%\"></div></foreignObject><g data-figma-bg-blur-radius=\"8\"><path d=\"M52 80C52 74.4772 56.4772 70 62 70H90C95.5229 70 100 74.4772 100 80V108C100 113.523 95.5228 118 90 118H62C56.4772 118 52 113.523 52 108V80Z\" style=\"fill:var(--ill-6941C6,#6941C6)\" fill-opacity=\"0.4\"/><path d=\"M76 90V94M76 98H76.01M86 94C86 99.5228 81.5228 104 76 104C70.4772 104 66 99.5228 66 94C66 88.4772 70.4772 84 76 84C81.5228 84 86 88.4772 86 94Z\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g><defs><filter id=\"filter0_dd_1182_1744\" x=\"1.33333\" y=\"12\" width=\"148.333\" height=\"105.333\" filterUnits=\"userSpaceOnUse\" color-interpolation-filters=\"sRGB\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"3.33333\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect1_dropShadow_1182_1744\"/><feOffset dy=\"6.66667\"/><feGaussianBlur stdDeviation=\"3.33333\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.04 0\"/><feBlend mode=\"normal\" in2=\"BackgroundImageFix\" result=\"effect1_dropShadow_1182_1744\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"3.33333\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect2_dropShadow_1182_1744\"/><feOffset dy=\"16.6667\"/><feGaussianBlur stdDeviation=\"10\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.1 0\"/><feBlend mode=\"normal\" in2=\"effect1_dropShadow_1182_1744\" result=\"effect2_dropShadow_1182_1744\"/><feBlend mode=\"normal\" in=\"SourceGraphic\" in2=\"effect2_dropShadow_1182_1744\" result=\"shape\"/></filter><clipPath id=\"bgblur_0_1182_1744_clip_path\" transform=\"translate(-44 -62)\"><path d=\"M52 80C52 74.4772 56.4772 70 62 70H90C95.5229 70 100 74.4772 100 80V108C100 113.523 95.5228 118 90 118H62C56.4772 118 52 113.523 52 108V80Z\"/></clipPath><linearGradient id=\"paint0_linear_1182_1744\" x1=\"22.0049\" y1=\"83.1477\" x2=\"19.9135\" y2=\"17.2505\" gradientUnits=\"userSpaceOnUse\"><stop style=\"stop-color:var(--ill-E9D7FE,#E9D7FE)\"/><stop offset=\"1\" style=\"stop-color:var(--ill-F4EBFF,#F4EBFF)\"/></linearGradient></defs></svg>","documents-gray-lg":"<svg width=\"229\" height=\"168\" aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 229 168\" fill=\"none\"><circle cx=\"116.83\" cy=\"88\" r=\"80\" style=\"fill:var(--ill-EAECF0,#EAECF0)\"/><circle cx=\"32.8304\" cy=\"28\" r=\"8\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><circle cx=\"204.83\" cy=\"134\" r=\"6\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><circle cx=\"31.8304\" cy=\"146\" r=\"10\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><circle cx=\"216.83\" cy=\"46\" r=\"10\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><circle cx=\"197.83\" cy=\"19\" r=\"7\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><g filter=\"url(#filter0_dd_1182_2741)\"><path d=\"M62.9085 132.214L115.36 107.755C117.993 106.527 119.133 103.397 117.905 100.763L86.9291 34.3361L65.9537 26.7017L23.039 46.7132C20.4055 47.9412 19.2662 51.0715 20.4942 53.7049L55.9167 129.669C57.1447 132.302 60.2751 133.442 62.9085 132.214Z\" fill=\"url(#paint0_linear_1182_2741)\"/><path d=\"M65.9534 26.7017L86.9288 34.3361L72.6239 41.0066L65.9534 26.7017Z\" style=\"fill:var(--ill-D0D5DD,#D0D5DD)\"/></g><g filter=\"url(#filter1_dd_1182_2741)\"><path d=\"M87.9821 114.339H145.856C148.761 114.339 151.117 111.984 151.117 109.078V35.7837L135.333 20H87.9821C85.0764 20 82.7208 22.3555 82.7208 25.2612V109.078C82.7208 111.984 85.0764 114.339 87.9821 114.339Z\" fill=\"url(#paint1_linear_1182_2741)\"/><path d=\"M135.333 20L151.117 35.7837H135.333V20Z\" style=\"fill:var(--ill-D0D5DD,#D0D5DD)\"/></g><g filter=\"url(#filter2_dd_1182_2741)\"><path d=\"M117.741 107.724L170.193 132.182C172.826 133.41 175.956 132.271 177.184 129.638L208.16 63.2103L200.526 42.2349L157.611 22.2235C154.977 20.9955 151.847 22.1348 150.619 24.7683L115.196 100.732C113.968 103.366 115.108 106.496 117.741 107.724Z\" fill=\"url(#paint2_linear_1182_2741)\"/><path d=\"M200.525 42.2349L208.16 63.2102L193.855 56.5398L200.525 42.2349Z\" style=\"fill:var(--ill-D0D5DD,#D0D5DD)\"/></g><foreignObject x=\"80.8304\" y=\"88\" width=\"72\" height=\"72\"><div xmlns=\"http://www.w3.org/1999/xhtml\" style=\"backdrop-filter:blur(4px);clip-path:url(#bgblur_0_1182_2741_clip_path);height:100%;width:100%\"></div></foreignObject><g data-figma-bg-blur-radius=\"8\"><path d=\"M88.8304 108C88.8304 101.373 94.203 96 100.83 96H132.83C139.458 96 144.83 101.373 144.83 108V140C144.83 146.627 139.458 152 132.83 152H100.83C94.203 152 88.8304 146.627 88.8304 140V108Z\" style=\"fill:var(--ill-344054,#344054)\" fill-opacity=\"0.4\"/><path d=\"M121.497 128.667L116.83 124L112.164 128.667M116.83 124V134.5M126.164 129.533C127.589 128.356 128.497 126.576 128.497 124.583C128.497 121.04 125.624 118.167 122.08 118.167C121.825 118.167 121.587 118.034 121.458 117.814C119.936 115.232 117.127 113.5 113.914 113.5C109.081 113.5 105.164 117.418 105.164 122.25C105.164 124.66 106.138 126.843 107.715 128.426\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g><defs><filter id=\"filter0_dd_1182_2741\" x=\"-1.72931\" y=\"0.03125\" width=\"141.857\" height=\"154.406\" filterUnits=\"userSpaceOnUse\" color-interpolation-filters=\"sRGB\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect1_dropShadow_1182_2741\"/><feOffset/><feGaussianBlur stdDeviation=\"4\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.03 0\"/><feBlend mode=\"normal\" in2=\"BackgroundImageFix\" result=\"effect1_dropShadow_1182_2741\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect2_dropShadow_1182_2741\"/><feOffset/><feGaussianBlur stdDeviation=\"12\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.08 0\"/><feBlend mode=\"normal\" in2=\"effect1_dropShadow_1182_2741\" result=\"effect2_dropShadow_1182_2741\"/><feBlend mode=\"normal\" in=\"SourceGraphic\" in2=\"effect2_dropShadow_1182_2741\" result=\"shape\"/></filter><filter id=\"filter1_dd_1182_2741\" x=\"62.7208\" y=\"0\" width=\"108.396\" height=\"134.339\" filterUnits=\"userSpaceOnUse\" color-interpolation-filters=\"sRGB\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect1_dropShadow_1182_2741\"/><feOffset/><feGaussianBlur stdDeviation=\"4\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.03 0\"/><feBlend mode=\"normal\" in2=\"BackgroundImageFix\" result=\"effect1_dropShadow_1182_2741\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect2_dropShadow_1182_2741\"/><feOffset/><feGaussianBlur stdDeviation=\"12\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.08 0\"/><feBlend mode=\"normal\" in2=\"effect1_dropShadow_1182_2741\" result=\"effect2_dropShadow_1182_2741\"/><feBlend mode=\"normal\" in=\"SourceGraphic\" in2=\"effect2_dropShadow_1182_2741\" result=\"shape\"/></filter><filter id=\"filter2_dd_1182_2741\" x=\"92.973\" y=\"0\" width=\"141.857\" height=\"154.406\" filterUnits=\"userSpaceOnUse\" color-interpolation-filters=\"sRGB\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect1_dropShadow_1182_2741\"/><feOffset/><feGaussianBlur stdDeviation=\"4\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.03 0\"/><feBlend mode=\"normal\" in2=\"BackgroundImageFix\" result=\"effect1_dropShadow_1182_2741\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect2_dropShadow_1182_2741\"/><feOffset/><feGaussianBlur stdDeviation=\"12\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.08 0\"/><feBlend mode=\"normal\" in2=\"effect1_dropShadow_1182_2741\" result=\"effect2_dropShadow_1182_2741\"/><feBlend mode=\"normal\" in=\"SourceGraphic\" in2=\"effect2_dropShadow_1182_2741\" result=\"shape\"/></filter><clipPath id=\"bgblur_0_1182_2741_clip_path\" transform=\"translate(-80.8304 -88)\"><path d=\"M88.8304 108C88.8304 101.373 94.203 96 100.83 96H132.83C139.458 96 144.83 101.373 144.83 108V140C144.83 146.627 139.458 152 132.83 152H100.83C94.203 152 88.8304 146.627 88.8304 140V108Z\"/></clipPath><linearGradient id=\"paint0_linear_1182_2741\" x1=\"59.827\" y1=\"132.418\" x2=\"18.0275\" y2=\"57.0089\" gradientUnits=\"userSpaceOnUse\"><stop style=\"stop-color:var(--ill-E4E7EC,#E4E7EC)\"/><stop offset=\"1\" style=\"stop-color:var(--ill-F9FAFB,#F9FAFB)\"/></linearGradient><linearGradient id=\"paint1_linear_1182_2741\" x1=\"85.1027\" y1=\"113.223\" x2=\"79.0889\" y2=\"27.2131\" gradientUnits=\"userSpaceOnUse\"><stop style=\"stop-color:var(--ill-E4E7EC,#E4E7EC)\"/><stop offset=\"1\" style=\"stop-color:var(--ill-F9FAFB,#F9FAFB)\"/></linearGradient><linearGradient id=\"paint2_linear_1182_2741\" x1=\"115.604\" y1=\"105.495\" x2=\"146.503\" y2=\"25.0024\" gradientUnits=\"userSpaceOnUse\"><stop style=\"stop-color:var(--ill-E4E7EC,#E4E7EC)\"/><stop offset=\"1\" style=\"stop-color:var(--ill-F9FAFB,#F9FAFB)\"/></linearGradient></defs></svg>","documents-gray-md":"<svg width=\"184\" height=\"138\" aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 184 138\" fill=\"none\"><circle cx=\"93.6852\" cy=\"74\" r=\"64\" style=\"fill:var(--ill-EAECF0,#EAECF0)\"/><circle cx=\"27.6852\" cy=\"22\" r=\"6\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><circle cx=\"24.6852\" cy=\"122\" r=\"8\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><circle cx=\"171.685\" cy=\"106\" r=\"8\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><circle cx=\"156.685\" cy=\"19\" r=\"5\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><g filter=\"url(#filter0_dd_1182_2009)\"><path d=\"M52.6224 105.314L92.4999 86.7185C94.5021 85.7848 95.3683 83.4049 94.4347 81.4028L70.8847 30.8995L54.9376 25.0953L22.3105 40.3095C20.3083 41.2431 19.4421 43.6231 20.3757 45.6252L47.3067 103.379C48.2403 105.381 50.6202 106.247 52.6224 105.314Z\" fill=\"url(#paint0_linear_1182_2009)\"/><path d=\"M54.9376 25.0952L70.8847 30.8995L60.009 35.9709L54.9376 25.0952Z\" style=\"fill:var(--ill-D0D5DD,#D0D5DD)\"/></g><g filter=\"url(#filter1_dd_1182_2009)\"><path d=\"M71.6852 91.7241H115.685C117.894 91.7241 119.685 89.9333 119.685 87.7241V32L107.685 20H71.6852C69.4761 20 67.6852 21.7909 67.6852 24V87.7241C67.6852 89.9333 69.4761 91.7241 71.6852 91.7241Z\" fill=\"url(#paint1_linear_1182_2009)\"/><path d=\"M107.685 20L119.685 32H107.685V20Z\" style=\"fill:var(--ill-D0D5DD,#D0D5DD)\"/></g><g filter=\"url(#filter2_dd_1182_2009)\"><path d=\"M94.3106 86.6946L134.188 105.29C136.19 106.223 138.57 105.357 139.504 103.355L163.054 52.8518L157.25 36.9047L124.622 21.6905C122.62 20.7569 120.24 21.6231 119.307 23.6252L92.3758 81.3789C91.4422 83.3811 92.3084 85.761 94.3106 86.6946Z\" fill=\"url(#paint2_linear_1182_2009)\"/><path d=\"M157.25 36.9048L163.054 52.8519L152.178 47.7805L157.25 36.9048Z\" style=\"fill:var(--ill-D0D5DD,#D0D5DD)\"/></g><foreignObject x=\"57.6852\" y=\"70\" width=\"72\" height=\"72\"><div xmlns=\"http://www.w3.org/1999/xhtml\" style=\"backdrop-filter:blur(4px);clip-path:url(#bgblur_0_1182_2009_clip_path);height:100%;width:100%\"></div></foreignObject><g data-figma-bg-blur-radius=\"8\"><path d=\"M65.6852 90C65.6852 83.3726 71.0578 78 77.6852 78H109.685C116.313 78 121.685 83.3726 121.685 90V122C121.685 128.627 116.313 134 109.685 134H77.6852C71.0578 134 65.6852 128.627 65.6852 122V90Z\" style=\"fill:var(--ill-344054,#344054)\" fill-opacity=\"0.4\"/><path d=\"M98.3519 110.667L93.6853 106L89.0186 110.667M93.6853 106V116.5M103.019 111.533C104.444 110.356 105.352 108.576 105.352 106.583C105.352 103.04 102.479 100.167 98.9353 100.167C98.6803 100.167 98.4418 100.034 98.3124 99.814C96.791 97.2323 93.9821 95.5 90.7686 95.5C85.9361 95.5 82.0186 99.4175 82.0186 104.25C82.0186 106.66 82.9933 108.843 84.57 110.426\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g><defs><filter id=\"filter0_dd_1182_2009\" x=\"-1.31476\" y=\"0.0238037\" width=\"117.44\" height=\"126.98\" filterUnits=\"userSpaceOnUse\" color-interpolation-filters=\"sRGB\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect1_dropShadow_1182_2009\"/><feOffset/><feGaussianBlur stdDeviation=\"4\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.03 0\"/><feBlend mode=\"normal\" in2=\"BackgroundImageFix\" result=\"effect1_dropShadow_1182_2009\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect2_dropShadow_1182_2009\"/><feOffset/><feGaussianBlur stdDeviation=\"12\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.08 0\"/><feBlend mode=\"normal\" in2=\"effect1_dropShadow_1182_2009\" result=\"effect2_dropShadow_1182_2009\"/><feBlend mode=\"normal\" in=\"SourceGraphic\" in2=\"effect2_dropShadow_1182_2009\" result=\"shape\"/></filter><filter id=\"filter1_dd_1182_2009\" x=\"47.6852\" y=\"0\" width=\"92\" height=\"111.724\" filterUnits=\"userSpaceOnUse\" color-interpolation-filters=\"sRGB\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect1_dropShadow_1182_2009\"/><feOffset/><feGaussianBlur stdDeviation=\"4\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.03 0\"/><feBlend mode=\"normal\" in2=\"BackgroundImageFix\" result=\"effect1_dropShadow_1182_2009\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect2_dropShadow_1182_2009\"/><feOffset/><feGaussianBlur stdDeviation=\"12\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.08 0\"/><feBlend mode=\"normal\" in2=\"effect1_dropShadow_1182_2009\" result=\"effect2_dropShadow_1182_2009\"/><feBlend mode=\"normal\" in=\"SourceGraphic\" in2=\"effect2_dropShadow_1182_2009\" result=\"shape\"/></filter><filter id=\"filter2_dd_1182_2009\" x=\"70.6853\" y=\"0\" width=\"117.44\" height=\"126.98\" filterUnits=\"userSpaceOnUse\" color-interpolation-filters=\"sRGB\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect1_dropShadow_1182_2009\"/><feOffset/><feGaussianBlur stdDeviation=\"4\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.03 0\"/><feBlend mode=\"normal\" in2=\"BackgroundImageFix\" result=\"effect1_dropShadow_1182_2009\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect2_dropShadow_1182_2009\"/><feOffset/><feGaussianBlur stdDeviation=\"12\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.08 0\"/><feBlend mode=\"normal\" in2=\"effect1_dropShadow_1182_2009\" result=\"effect2_dropShadow_1182_2009\"/><feBlend mode=\"normal\" in=\"SourceGraphic\" in2=\"effect2_dropShadow_1182_2009\" result=\"shape\"/></filter><clipPath id=\"bgblur_0_1182_2009_clip_path\" transform=\"translate(-57.6852 -70)\"><path d=\"M65.6852 90C65.6852 83.3726 71.0578 78 77.6852 78H109.685C116.313 78 121.685 83.3726 121.685 90V122C121.685 128.627 116.313 134 109.685 134H77.6852C71.0578 134 65.6852 128.627 65.6852 122V90Z\"/></clipPath><linearGradient id=\"paint0_linear_1182_2009\" x1=\"50.2796\" y1=\"105.469\" x2=\"18.5003\" y2=\"48.1371\" gradientUnits=\"userSpaceOnUse\"><stop style=\"stop-color:var(--ill-E4E7EC,#E4E7EC)\"/><stop offset=\"1\" style=\"stop-color:var(--ill-F9FAFB,#F9FAFB)\"/></linearGradient><linearGradient id=\"paint1_linear_1182_2009\" x1=\"69.4961\" y1=\"90.8751\" x2=\"64.924\" y2=\"25.484\" gradientUnits=\"userSpaceOnUse\"><stop style=\"stop-color:var(--ill-E4E7EC,#E4E7EC)\"/><stop offset=\"1\" style=\"stop-color:var(--ill-F9FAFB,#F9FAFB)\"/></linearGradient><linearGradient id=\"paint2_linear_1182_2009\" x1=\"92.6854\" y1=\"85\" x2=\"116.177\" y2=\"23.8032\" gradientUnits=\"userSpaceOnUse\"><stop style=\"stop-color:var(--ill-E4E7EC,#E4E7EC)\"/><stop offset=\"1\" style=\"stop-color:var(--ill-F9FAFB,#F9FAFB)\"/></linearGradient></defs></svg>","documents-gray-sm":"<svg width=\"160\" height=\"130\" aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 160 130\" fill=\"none\"><circle cx=\"81.4646\" cy=\"64\" r=\"52\" style=\"fill:var(--ill-EAECF0,#EAECF0)\"/><g filter=\"url(#filter0_dd_1182_1949)\"><path d=\"M47.1913 91.1102L80.4298 75.6108C82.0986 74.8326 82.8206 72.8489 82.0424 71.1801L62.4131 29.0849L49.121 24.2469L21.9258 36.9282C20.257 37.7064 19.535 39.6901 20.3132 41.359L42.7605 89.4975C43.5387 91.1663 45.5224 91.8883 47.1913 91.1102Z\" fill=\"url(#paint0_linear_1182_1949)\"/><path d=\"M49.1215 24.2471L62.4136 29.085L53.3486 33.3121L49.1215 24.2471Z\" style=\"fill:var(--ill-D0D5DD,#D0D5DD)\"/></g><g filter=\"url(#filter1_dd_1182_1949)\"><path d=\"M63.0807 79.7831H99.7554C101.597 79.7831 103.089 78.2904 103.089 76.4491V30.0022L93.0873 20H63.0807C61.2394 20 59.7467 21.4927 59.7467 23.3341V76.4491C59.7467 78.2904 61.2394 79.7831 63.0807 79.7831Z\" fill=\"url(#paint1_linear_1182_1949)\"/><path d=\"M93.0872 20L103.089 30.0022H93.0872V20Z\" style=\"fill:var(--ill-D0D5DD,#D0D5DD)\"/></g><g filter=\"url(#filter2_dd_1182_1949)\"><path d=\"M81.9391 75.5909L115.178 91.0903C116.846 91.8685 118.83 91.1465 119.608 89.4777L139.238 47.3825L134.4 34.0903L107.205 21.409C105.536 20.6308 103.552 21.3529 102.774 23.0217L80.3265 71.1602C79.5483 72.8291 80.2703 74.8128 81.9391 75.5909Z\" fill=\"url(#paint2_linear_1182_1949)\"/><path d=\"M134.4 34.0903L139.238 47.3825L130.173 43.1554L134.4 34.0903Z\" style=\"fill:var(--ill-D0D5DD,#D0D5DD)\"/></g><circle cx=\"26.4646\" cy=\"23\" r=\"5\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><circle cx=\"23.4646\" cy=\"121\" r=\"7\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><circle cx=\"150.465\" cy=\"47\" r=\"7\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><circle cx=\"139.465\" cy=\"20\" r=\"4\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><foreignObject x=\"49.4646\" y=\"66\" width=\"64\" height=\"64\"><div xmlns=\"http://www.w3.org/1999/xhtml\" style=\"backdrop-filter:blur(4px);clip-path:url(#bgblur_0_1182_1949_clip_path);height:100%;width:100%\"></div></foreignObject><g data-figma-bg-blur-radius=\"8\"><path d=\"M57.4646 84C57.4646 78.4772 61.9417 74 67.4646 74H95.4646C100.987 74 105.465 78.4772 105.465 84V112C105.465 117.523 100.987 122 95.4646 122H67.4646C61.9417 122 57.4646 117.523 57.4646 112V84Z\" style=\"fill:var(--ill-344054,#344054)\" fill-opacity=\"0.4\"/><path d=\"M85.4646 102L81.4646 98L77.4646 102M81.4646 98V107M89.4646 102.743C90.6861 101.734 91.4646 100.208 91.4646 98.5C91.4646 95.4624 89.0021 93 85.9646 93C85.7461 93 85.5416 92.886 85.4307 92.6977C84.1266 90.4848 81.719 89 78.9646 89C74.8224 89 71.4646 92.3579 71.4646 96.5C71.4646 98.5661 72.3 100.437 73.6515 101.794\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g><defs><filter id=\"filter0_dd_1182_1949\" x=\"-1.09586\" y=\"0.0198975\" width=\"104.547\" height=\"112.499\" filterUnits=\"userSpaceOnUse\" color-interpolation-filters=\"sRGB\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect1_dropShadow_1182_1949\"/><feOffset/><feGaussianBlur stdDeviation=\"4\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.03 0\"/><feBlend mode=\"normal\" in2=\"BackgroundImageFix\" result=\"effect1_dropShadow_1182_1949\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect2_dropShadow_1182_1949\"/><feOffset/><feGaussianBlur stdDeviation=\"12\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.08 0\"/><feBlend mode=\"normal\" in2=\"effect1_dropShadow_1182_1949\" result=\"effect2_dropShadow_1182_1949\"/><feBlend mode=\"normal\" in=\"SourceGraphic\" in2=\"effect2_dropShadow_1182_1949\" result=\"shape\"/></filter><filter id=\"filter1_dd_1182_1949\" x=\"39.7467\" y=\"0\" width=\"83.3428\" height=\"99.7831\" filterUnits=\"userSpaceOnUse\" color-interpolation-filters=\"sRGB\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect1_dropShadow_1182_1949\"/><feOffset/><feGaussianBlur stdDeviation=\"4\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.03 0\"/><feBlend mode=\"normal\" in2=\"BackgroundImageFix\" result=\"effect1_dropShadow_1182_1949\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect2_dropShadow_1182_1949\"/><feOffset/><feGaussianBlur stdDeviation=\"12\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.08 0\"/><feBlend mode=\"normal\" in2=\"effect1_dropShadow_1182_1949\" result=\"effect2_dropShadow_1182_1949\"/><feBlend mode=\"normal\" in=\"SourceGraphic\" in2=\"effect2_dropShadow_1182_1949\" result=\"shape\"/></filter><filter id=\"filter2_dd_1182_1949\" x=\"58.9174\" y=\"0\" width=\"104.547\" height=\"112.499\" filterUnits=\"userSpaceOnUse\" color-interpolation-filters=\"sRGB\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect1_dropShadow_1182_1949\"/><feOffset/><feGaussianBlur stdDeviation=\"4\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.03 0\"/><feBlend mode=\"normal\" in2=\"BackgroundImageFix\" result=\"effect1_dropShadow_1182_1949\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect2_dropShadow_1182_1949\"/><feOffset/><feGaussianBlur stdDeviation=\"12\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.08 0\"/><feBlend mode=\"normal\" in2=\"effect1_dropShadow_1182_1949\" result=\"effect2_dropShadow_1182_1949\"/><feBlend mode=\"normal\" in=\"SourceGraphic\" in2=\"effect2_dropShadow_1182_1949\" result=\"shape\"/></filter><clipPath id=\"bgblur_0_1182_1949_clip_path\" transform=\"translate(-49.4646 -66)\"><path d=\"M57.4646 84C57.4646 78.4772 61.9417 74 67.4646 74H95.4646C100.987 74 105.465 78.4772 105.465 84V112C105.465 117.523 100.987 122 95.4646 122H67.4646C61.9417 122 57.4646 117.523 57.4646 112V84Z\"/></clipPath><linearGradient id=\"paint0_linear_1182_1949\" x1=\"45.2385\" y1=\"91.2399\" x2=\"18.75\" y2=\"43.4527\" gradientUnits=\"userSpaceOnUse\"><stop style=\"stop-color:var(--ill-E4E7EC,#E4E7EC)\"/><stop offset=\"1\" style=\"stop-color:var(--ill-F9FAFB,#F9FAFB)\"/></linearGradient><linearGradient id=\"paint1_linear_1182_1949\" x1=\"61.2561\" y1=\"79.0755\" x2=\"57.4452\" y2=\"24.571\" gradientUnits=\"userSpaceOnUse\"><stop style=\"stop-color:var(--ill-E4E7EC,#E4E7EC)\"/><stop offset=\"1\" style=\"stop-color:var(--ill-F9FAFB,#F9FAFB)\"/></linearGradient><linearGradient id=\"paint2_linear_1182_1949\" x1=\"80.5845\" y1=\"74.1785\" x2=\"100.165\" y2=\"23.17\" gradientUnits=\"userSpaceOnUse\"><stop style=\"stop-color:var(--ill-E4E7EC,#E4E7EC)\"/><stop offset=\"1\" style=\"stop-color:var(--ill-F9FAFB,#F9FAFB)\"/></linearGradient></defs></svg>","documents-primary-lg":"<svg width=\"229\" height=\"168\" aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 229 168\" fill=\"none\"><circle cx=\"116.83\" cy=\"88\" r=\"80\" style=\"fill:var(--ill-D9D6FE,#D9D6FE)\"/><circle cx=\"32.8304\" cy=\"28\" r=\"8\" style=\"fill:var(--ill-EBE9FE,#EBE9FE)\"/><circle cx=\"204.83\" cy=\"134\" r=\"6\" style=\"fill:var(--ill-EBE9FE,#EBE9FE)\"/><circle cx=\"31.8304\" cy=\"146\" r=\"10\" style=\"fill:var(--ill-EBE9FE,#EBE9FE)\"/><circle cx=\"216.83\" cy=\"46\" r=\"10\" style=\"fill:var(--ill-EBE9FE,#EBE9FE)\"/><circle cx=\"197.83\" cy=\"19\" r=\"7\" style=\"fill:var(--ill-F2F4F7,#F2F4F7)\"/><g filter=\"url(#filter0_dd_1182_2576)\"><path d=\"M62.9085 132.214L115.36 107.755C117.993 106.527 119.133 103.397 117.905 100.763L86.9291 34.3361L65.9537 26.7017L23.039 46.7132C20.4055 47.9412 19.2662 51.0715 20.4942 53.7049L55.9167 129.669C57.1447 132.302 60.2751 133.442 62.9085 132.214Z\" fill=\"url(#paint0_linear_1182_2576)\"/><path d=\"M65.9534 26.7017L86.9288 34.3361L72.6239 41.0066L65.9534 26.7017Z\" style=\"fill:var(--ill-BDB4FE,#BDB4FE)\"/></g><g filter=\"url(#filter1_dd_1182_2576)\"><path d=\"M87.9821 114.339H145.856C148.761 114.339 151.117 111.984 151.117 109.078V35.7837L135.333 20H87.9821C85.0764 20 82.7208 22.3555 82.7208 25.2612V109.078C82.7208 111.984 85.0764 114.339 87.9821 114.339Z\" fill=\"url(#paint1_linear_1182_2576)\"/><path d=\"M135.333 20L151.117 35.7837H135.333V20Z\" style=\"fill:var(--ill-BDB4FE,#BDB4FE)\"/></g><g filter=\"url(#filter2_dd_1182_2576)\"><path d=\"M117.741 107.724L170.193 132.182C172.826 133.41 175.956 132.271 177.184 129.638L208.16 63.2103L200.526 42.2349L157.611 22.2235C154.977 20.9955 151.847 22.1348 150.619 24.7683L115.196 100.732C113.968 103.366 115.108 106.496 117.741 107.724Z\" fill=\"url(#paint2_linear_1182_2576)\"/><path d=\"M200.525 42.2349L208.16 63.2102L193.855 56.5398L200.525 42.2349Z\" style=\"fill:var(--ill-BDB4FE,#BDB4FE)\"/></g><foreignObject x=\"80.8304\" y=\"88\" width=\"72\" height=\"72\"><div xmlns=\"http://www.w3.org/1999/xhtml\" style=\"backdrop-filter:blur(4px);clip-path:url(#bgblur_0_1182_2576_clip_path);height:100%;width:100%\"></div></foreignObject><g data-figma-bg-blur-radius=\"8\"><path d=\"M88.8304 108C88.8304 101.373 94.203 96 100.83 96H132.83C139.458 96 144.83 101.373 144.83 108V140C144.83 146.627 139.458 152 132.83 152H100.83C94.203 152 88.8304 146.627 88.8304 140V108Z\" style=\"fill:var(--ill-6941C6,#6941C6)\" fill-opacity=\"0.4\"/><path d=\"M121.497 128.667L116.83 124L112.164 128.667M116.83 124V134.5M126.164 129.533C127.589 128.356 128.497 126.576 128.497 124.583C128.497 121.04 125.624 118.167 122.08 118.167C121.825 118.167 121.587 118.034 121.458 117.814C119.936 115.232 117.127 113.5 113.914 113.5C109.081 113.5 105.164 117.418 105.164 122.25C105.164 124.66 106.138 126.843 107.715 128.426\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g><defs><filter id=\"filter0_dd_1182_2576\" x=\"-1.72931\" y=\"0.03125\" width=\"141.857\" height=\"154.406\" filterUnits=\"userSpaceOnUse\" color-interpolation-filters=\"sRGB\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect1_dropShadow_1182_2576\"/><feOffset/><feGaussianBlur stdDeviation=\"4\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.03 0\"/><feBlend mode=\"normal\" in2=\"BackgroundImageFix\" result=\"effect1_dropShadow_1182_2576\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect2_dropShadow_1182_2576\"/><feOffset/><feGaussianBlur stdDeviation=\"12\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.08 0\"/><feBlend mode=\"normal\" in2=\"effect1_dropShadow_1182_2576\" result=\"effect2_dropShadow_1182_2576\"/><feBlend mode=\"normal\" in=\"SourceGraphic\" in2=\"effect2_dropShadow_1182_2576\" result=\"shape\"/></filter><filter id=\"filter1_dd_1182_2576\" x=\"62.7208\" y=\"0\" width=\"108.396\" height=\"134.339\" filterUnits=\"userSpaceOnUse\" color-interpolation-filters=\"sRGB\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect1_dropShadow_1182_2576\"/><feOffset/><feGaussianBlur stdDeviation=\"4\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.03 0\"/><feBlend mode=\"normal\" in2=\"BackgroundImageFix\" result=\"effect1_dropShadow_1182_2576\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect2_dropShadow_1182_2576\"/><feOffset/><feGaussianBlur stdDeviation=\"12\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.08 0\"/><feBlend mode=\"normal\" in2=\"effect1_dropShadow_1182_2576\" result=\"effect2_dropShadow_1182_2576\"/><feBlend mode=\"normal\" in=\"SourceGraphic\" in2=\"effect2_dropShadow_1182_2576\" result=\"shape\"/></filter><filter id=\"filter2_dd_1182_2576\" x=\"92.973\" y=\"0\" width=\"141.857\" height=\"154.406\" filterUnits=\"userSpaceOnUse\" color-interpolation-filters=\"sRGB\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect1_dropShadow_1182_2576\"/><feOffset/><feGaussianBlur stdDeviation=\"4\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.03 0\"/><feBlend mode=\"normal\" in2=\"BackgroundImageFix\" result=\"effect1_dropShadow_1182_2576\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect2_dropShadow_1182_2576\"/><feOffset/><feGaussianBlur stdDeviation=\"12\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.08 0\"/><feBlend mode=\"normal\" in2=\"effect1_dropShadow_1182_2576\" result=\"effect2_dropShadow_1182_2576\"/><feBlend mode=\"normal\" in=\"SourceGraphic\" in2=\"effect2_dropShadow_1182_2576\" result=\"shape\"/></filter><clipPath id=\"bgblur_0_1182_2576_clip_path\" transform=\"translate(-80.8304 -88)\"><path d=\"M88.8304 108C88.8304 101.373 94.203 96 100.83 96H132.83C139.458 96 144.83 101.373 144.83 108V140C144.83 146.627 139.458 152 132.83 152H100.83C94.203 152 88.8304 146.627 88.8304 140V108Z\"/></clipPath><linearGradient id=\"paint0_linear_1182_2576\" x1=\"59.827\" y1=\"132.418\" x2=\"18.0275\" y2=\"57.0089\" gradientUnits=\"userSpaceOnUse\"><stop style=\"stop-color:var(--ill-E9D7FE,#E9D7FE)\"/><stop offset=\"1\" style=\"stop-color:var(--ill-F4EBFF,#F4EBFF)\"/></linearGradient><linearGradient id=\"paint1_linear_1182_2576\" x1=\"85.1027\" y1=\"113.223\" x2=\"79.0889\" y2=\"27.2131\" gradientUnits=\"userSpaceOnUse\"><stop style=\"stop-color:var(--ill-E9D7FE,#E9D7FE)\"/><stop offset=\"1\" style=\"stop-color:var(--ill-F4EBFF,#F4EBFF)\"/></linearGradient><linearGradient id=\"paint2_linear_1182_2576\" x1=\"115.604\" y1=\"105.495\" x2=\"146.503\" y2=\"25.0024\" gradientUnits=\"userSpaceOnUse\"><stop style=\"stop-color:var(--ill-E9D7FE,#E9D7FE)\"/><stop offset=\"1\" style=\"stop-color:var(--ill-F4EBFF,#F4EBFF)\"/></linearGradient></defs></svg>","documents-primary-md":"<svg width=\"184\" height=\"138\" aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 184 138\" fill=\"none\"><circle cx=\"93.6852\" cy=\"74\" r=\"64\" style=\"fill:var(--ill-D9D6FE,#D9D6FE)\"/><circle cx=\"27.6852\" cy=\"22\" r=\"6\" style=\"fill:var(--ill-EBE9FE,#EBE9FE)\"/><circle cx=\"24.6852\" cy=\"122\" r=\"8\" style=\"fill:var(--ill-EBE9FE,#EBE9FE)\"/><circle cx=\"171.685\" cy=\"106\" r=\"8\" style=\"fill:var(--ill-EBE9FE,#EBE9FE)\"/><circle cx=\"156.685\" cy=\"19\" r=\"5\" style=\"fill:var(--ill-EBE9FE,#EBE9FE)\"/><g filter=\"url(#filter0_dd_1182_1081)\"><path d=\"M52.6224 105.314L92.4999 86.7185C94.5021 85.7848 95.3683 83.4049 94.4347 81.4028L70.8847 30.8995L54.9376 25.0953L22.3105 40.3095C20.3083 41.2431 19.4421 43.6231 20.3757 45.6252L47.3067 103.379C48.2403 105.381 50.6202 106.247 52.6224 105.314Z\" fill=\"url(#paint0_linear_1182_1081)\"/><path d=\"M54.9376 25.0952L70.8847 30.8995L60.009 35.9709L54.9376 25.0952Z\" style=\"fill:var(--ill-BDB4FE,#BDB4FE)\"/></g><g filter=\"url(#filter1_dd_1182_1081)\"><path d=\"M71.6852 91.7241H115.685C117.894 91.7241 119.685 89.9333 119.685 87.7241V32L107.685 20H71.6852C69.4761 20 67.6852 21.7909 67.6852 24V87.7241C67.6852 89.9333 69.4761 91.7241 71.6852 91.7241Z\" fill=\"url(#paint1_linear_1182_1081)\"/><path d=\"M107.685 20L119.685 32H107.685V20Z\" style=\"fill:var(--ill-BDB4FE,#BDB4FE)\"/></g><g filter=\"url(#filter2_dd_1182_1081)\"><path d=\"M94.3106 86.6946L134.188 105.29C136.19 106.223 138.57 105.357 139.504 103.355L163.054 52.8518L157.25 36.9047L124.622 21.6905C122.62 20.7569 120.24 21.6231 119.307 23.6252L92.3758 81.3789C91.4422 83.3811 92.3084 85.761 94.3106 86.6946Z\" fill=\"url(#paint2_linear_1182_1081)\"/><path d=\"M157.25 36.9048L163.054 52.8519L152.178 47.7805L157.25 36.9048Z\" style=\"fill:var(--ill-BDB4FE,#BDB4FE)\"/></g><foreignObject x=\"57.6852\" y=\"70\" width=\"72\" height=\"72\"><div xmlns=\"http://www.w3.org/1999/xhtml\" style=\"backdrop-filter:blur(4px);clip-path:url(#bgblur_0_1182_1081_clip_path);height:100%;width:100%\"></div></foreignObject><g data-figma-bg-blur-radius=\"8\"><path d=\"M65.6852 90C65.6852 83.3726 71.0578 78 77.6852 78H109.685C116.313 78 121.685 83.3726 121.685 90V122C121.685 128.627 116.313 134 109.685 134H77.6852C71.0578 134 65.6852 128.627 65.6852 122V90Z\" style=\"fill:var(--ill-6941C6,#6941C6)\" fill-opacity=\"0.4\"/><path d=\"M98.3519 110.667L93.6853 106L89.0186 110.667M93.6853 106V116.5M103.019 111.533C104.444 110.356 105.352 108.576 105.352 106.583C105.352 103.04 102.479 100.167 98.9353 100.167C98.6803 100.167 98.4418 100.034 98.3124 99.814C96.791 97.2323 93.9821 95.5 90.7686 95.5C85.9361 95.5 82.0186 99.4175 82.0186 104.25C82.0186 106.66 82.9933 108.843 84.57 110.426\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g><defs><filter id=\"filter0_dd_1182_1081\" x=\"-1.31476\" y=\"0.0238037\" width=\"117.44\" height=\"126.98\" filterUnits=\"userSpaceOnUse\" color-interpolation-filters=\"sRGB\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect1_dropShadow_1182_1081\"/><feOffset/><feGaussianBlur stdDeviation=\"4\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.03 0\"/><feBlend mode=\"normal\" in2=\"BackgroundImageFix\" result=\"effect1_dropShadow_1182_1081\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect2_dropShadow_1182_1081\"/><feOffset/><feGaussianBlur stdDeviation=\"12\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.08 0\"/><feBlend mode=\"normal\" in2=\"effect1_dropShadow_1182_1081\" result=\"effect2_dropShadow_1182_1081\"/><feBlend mode=\"normal\" in=\"SourceGraphic\" in2=\"effect2_dropShadow_1182_1081\" result=\"shape\"/></filter><filter id=\"filter1_dd_1182_1081\" x=\"47.6852\" y=\"0\" width=\"92\" height=\"111.724\" filterUnits=\"userSpaceOnUse\" color-interpolation-filters=\"sRGB\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect1_dropShadow_1182_1081\"/><feOffset/><feGaussianBlur stdDeviation=\"4\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.03 0\"/><feBlend mode=\"normal\" in2=\"BackgroundImageFix\" result=\"effect1_dropShadow_1182_1081\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect2_dropShadow_1182_1081\"/><feOffset/><feGaussianBlur stdDeviation=\"12\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.08 0\"/><feBlend mode=\"normal\" in2=\"effect1_dropShadow_1182_1081\" result=\"effect2_dropShadow_1182_1081\"/><feBlend mode=\"normal\" in=\"SourceGraphic\" in2=\"effect2_dropShadow_1182_1081\" result=\"shape\"/></filter><filter id=\"filter2_dd_1182_1081\" x=\"70.6853\" y=\"0\" width=\"117.44\" height=\"126.98\" filterUnits=\"userSpaceOnUse\" color-interpolation-filters=\"sRGB\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect1_dropShadow_1182_1081\"/><feOffset/><feGaussianBlur stdDeviation=\"4\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.03 0\"/><feBlend mode=\"normal\" in2=\"BackgroundImageFix\" result=\"effect1_dropShadow_1182_1081\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect2_dropShadow_1182_1081\"/><feOffset/><feGaussianBlur stdDeviation=\"12\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.08 0\"/><feBlend mode=\"normal\" in2=\"effect1_dropShadow_1182_1081\" result=\"effect2_dropShadow_1182_1081\"/><feBlend mode=\"normal\" in=\"SourceGraphic\" in2=\"effect2_dropShadow_1182_1081\" result=\"shape\"/></filter><clipPath id=\"bgblur_0_1182_1081_clip_path\" transform=\"translate(-57.6852 -70)\"><path d=\"M65.6852 90C65.6852 83.3726 71.0578 78 77.6852 78H109.685C116.313 78 121.685 83.3726 121.685 90V122C121.685 128.627 116.313 134 109.685 134H77.6852C71.0578 134 65.6852 128.627 65.6852 122V90Z\"/></clipPath><linearGradient id=\"paint0_linear_1182_1081\" x1=\"50.2796\" y1=\"105.469\" x2=\"18.5003\" y2=\"48.1371\" gradientUnits=\"userSpaceOnUse\"><stop style=\"stop-color:var(--ill-E9D7FE,#E9D7FE)\"/><stop offset=\"1\" style=\"stop-color:var(--ill-F4EBFF,#F4EBFF)\"/></linearGradient><linearGradient id=\"paint1_linear_1182_1081\" x1=\"69.4961\" y1=\"90.8751\" x2=\"64.924\" y2=\"25.484\" gradientUnits=\"userSpaceOnUse\"><stop style=\"stop-color:var(--ill-E9D7FE,#E9D7FE)\"/><stop offset=\"1\" style=\"stop-color:var(--ill-F4EBFF,#F4EBFF)\"/></linearGradient><linearGradient id=\"paint2_linear_1182_1081\" x1=\"92.6854\" y1=\"85\" x2=\"116.177\" y2=\"23.8032\" gradientUnits=\"userSpaceOnUse\"><stop style=\"stop-color:var(--ill-E9D7FE,#E9D7FE)\"/><stop offset=\"1\" style=\"stop-color:var(--ill-F4EBFF,#F4EBFF)\"/></linearGradient></defs></svg>","documents-primary-sm":"<svg width=\"160\" height=\"130\" aria-hidden=\"true\" focusable=\"false\" viewBox=\"0 0 160 130\" fill=\"none\"><circle cx=\"81.4646\" cy=\"64\" r=\"52\" style=\"fill:var(--ill-D9D6FE,#D9D6FE)\"/><g filter=\"url(#filter0_dd_1182_1688)\"><path d=\"M47.1913 91.1102L80.4298 75.6108C82.0986 74.8326 82.8206 72.8489 82.0424 71.1801L62.4131 29.0849L49.121 24.2469L21.9258 36.9282C20.257 37.7064 19.535 39.6901 20.3132 41.359L42.7605 89.4975C43.5387 91.1663 45.5224 91.8883 47.1913 91.1102Z\" fill=\"url(#paint0_linear_1182_1688)\"/><path d=\"M49.1215 24.2471L62.4136 29.085L53.3486 33.3121L49.1215 24.2471Z\" style=\"fill:var(--ill-BDB4FE,#BDB4FE)\"/></g><g filter=\"url(#filter1_dd_1182_1688)\"><path d=\"M63.0807 79.7831H99.7554C101.597 79.7831 103.089 78.2904 103.089 76.4491V30.0022L93.0873 20H63.0807C61.2394 20 59.7467 21.4927 59.7467 23.3341V76.4491C59.7467 78.2904 61.2394 79.7831 63.0807 79.7831Z\" fill=\"url(#paint1_linear_1182_1688)\"/><path d=\"M93.0872 20L103.089 30.0022H93.0872V20Z\" style=\"fill:var(--ill-BDB4FE,#BDB4FE)\"/></g><g filter=\"url(#filter2_dd_1182_1688)\"><path d=\"M81.9391 75.5909L115.178 91.0903C116.846 91.8685 118.83 91.1465 119.608 89.4777L139.238 47.3825L134.4 34.0903L107.205 21.409C105.536 20.6308 103.552 21.3529 102.774 23.0217L80.3265 71.1602C79.5483 72.8291 80.2703 74.8128 81.9391 75.5909Z\" fill=\"url(#paint2_linear_1182_1688)\"/><path d=\"M134.4 34.0903L139.238 47.3825L130.173 43.1554L134.4 34.0903Z\" style=\"fill:var(--ill-BDB4FE,#BDB4FE)\"/></g><circle cx=\"26.4646\" cy=\"23\" r=\"5\" style=\"fill:var(--ill-EBE9FE,#EBE9FE)\"/><circle cx=\"23.4646\" cy=\"121\" r=\"7\" style=\"fill:var(--ill-EBE9FE,#EBE9FE)\"/><circle cx=\"150.465\" cy=\"47\" r=\"7\" style=\"fill:var(--ill-EBE9FE,#EBE9FE)\"/><circle cx=\"139.465\" cy=\"20\" r=\"4\" style=\"fill:var(--ill-EBE9FE,#EBE9FE)\"/><foreignObject x=\"49.4646\" y=\"66\" width=\"64\" height=\"64\"><div xmlns=\"http://www.w3.org/1999/xhtml\" style=\"backdrop-filter:blur(4px);clip-path:url(#bgblur_0_1182_1688_clip_path);height:100%;width:100%\"></div></foreignObject><g data-figma-bg-blur-radius=\"8\"><path d=\"M57.4646 84C57.4646 78.4772 61.9417 74 67.4646 74H95.4646C100.987 74 105.465 78.4772 105.465 84V112C105.465 117.523 100.987 122 95.4646 122H67.4646C61.9417 122 57.4646 117.523 57.4646 112V84Z\" style=\"fill:var(--ill-6941C6,#6941C6)\" fill-opacity=\"0.4\"/><path d=\"M85.4646 102L81.4646 98L77.4646 102M81.4646 98V107M89.4646 102.743C90.6861 101.734 91.4646 100.208 91.4646 98.5C91.4646 95.4624 89.0021 93 85.9646 93C85.7461 93 85.5416 92.886 85.4307 92.6977C84.1266 90.4848 81.719 89 78.9646 89C74.8224 89 71.4646 92.3579 71.4646 96.5C71.4646 98.5661 72.3 100.437 73.6515 101.794\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"white\"/></g><defs><filter id=\"filter0_dd_1182_1688\" x=\"-1.09586\" y=\"0.0198975\" width=\"104.547\" height=\"112.499\" filterUnits=\"userSpaceOnUse\" color-interpolation-filters=\"sRGB\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect1_dropShadow_1182_1688\"/><feOffset/><feGaussianBlur stdDeviation=\"4\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.03 0\"/><feBlend mode=\"normal\" in2=\"BackgroundImageFix\" result=\"effect1_dropShadow_1182_1688\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect2_dropShadow_1182_1688\"/><feOffset/><feGaussianBlur stdDeviation=\"12\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.08 0\"/><feBlend mode=\"normal\" in2=\"effect1_dropShadow_1182_1688\" result=\"effect2_dropShadow_1182_1688\"/><feBlend mode=\"normal\" in=\"SourceGraphic\" in2=\"effect2_dropShadow_1182_1688\" result=\"shape\"/></filter><filter id=\"filter1_dd_1182_1688\" x=\"39.7467\" y=\"0\" width=\"83.3428\" height=\"99.7831\" filterUnits=\"userSpaceOnUse\" color-interpolation-filters=\"sRGB\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect1_dropShadow_1182_1688\"/><feOffset/><feGaussianBlur stdDeviation=\"4\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.03 0\"/><feBlend mode=\"normal\" in2=\"BackgroundImageFix\" result=\"effect1_dropShadow_1182_1688\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect2_dropShadow_1182_1688\"/><feOffset/><feGaussianBlur stdDeviation=\"12\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.08 0\"/><feBlend mode=\"normal\" in2=\"effect1_dropShadow_1182_1688\" result=\"effect2_dropShadow_1182_1688\"/><feBlend mode=\"normal\" in=\"SourceGraphic\" in2=\"effect2_dropShadow_1182_1688\" result=\"shape\"/></filter><filter id=\"filter2_dd_1182_1688\" x=\"58.9174\" y=\"0\" width=\"104.547\" height=\"112.499\" filterUnits=\"userSpaceOnUse\" color-interpolation-filters=\"sRGB\"><feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect1_dropShadow_1182_1688\"/><feOffset/><feGaussianBlur stdDeviation=\"4\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.03 0\"/><feBlend mode=\"normal\" in2=\"BackgroundImageFix\" result=\"effect1_dropShadow_1182_1688\"/><feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/><feMorphology radius=\"4\" operator=\"erode\" in=\"SourceAlpha\" result=\"effect2_dropShadow_1182_1688\"/><feOffset/><feGaussianBlur stdDeviation=\"12\"/><feComposite in2=\"hardAlpha\" operator=\"out\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.08 0\"/><feBlend mode=\"normal\" in2=\"effect1_dropShadow_1182_1688\" result=\"effect2_dropShadow_1182_1688\"/><feBlend mode=\"normal\" in=\"SourceGraphic\" in2=\"effect2_dropShadow_1182_1688\" result=\"shape\"/></filter><clipPath id=\"bgblur_0_1182_1688_clip_path\" transform=\"translate(-49.4646 -66)\"><path d=\"M57.4646 84C57.4646 78.4772 61.9417 74 67.4646 74H95.4646C100.987 74 105.465 78.4772 105.465 84V112C105.465 117.523 100.987 122 95.4646 122H67.4646C61.9417 122 57.4646 117.523 57.4646 112V84Z\"/></clipPath><linearGradient id=\"paint0_linear_1182_1688\" x1=\"45.2385\" y1=\"91.2399\" x2=\"18.75\" y2=\"43.4527\" gradientUnits=\"userSpaceOnUse\"><stop style=\"stop-color:var(--ill-E9D7FE,#E9D7FE)\"/><stop offset=\"1\" style=\"stop-color:var(--ill-F4EBFF,#F4EBFF)\"/></linearGradient><linearGradient id=\"paint1_linear_1182_1688\" x1=\"61.2561\" y1=\"79.0755\" x2=\"57.4452\" y2=\"24.571\" gradientUnits=\"userSpaceOnUse\"><stop style=\"stop-color:var(--ill-E9D7FE,#E9D7FE)\"/><stop offset=\"1\" style=\"stop-color:var(--ill-F4EBFF,#F4EBFF)\"/></linearGradient><linearGradient id=\"paint2_linear_1182_1688\" x1=\"80.5845\" y1=\"74.1785\" x2=\"100.165\" y2=\"23.17\" gradientUnits=\"userSpaceOnUse\"><stop style=\"stop-color:var(--ill-E9D7FE,#E9D7FE)\"/><stop offset=\"1\" style=\"stop-color:var(--ill-F4EBFF,#F4EBFF)\"/></linearGradient></defs></svg>"};
  var illSeq = 0;
  function Illustration(props) {
    var style = props.type || props.illustration || "cloud", color = props.color === "gray" ? "gray" : "primary", size = ["sm", "md", "lg"].indexOf(props.size) >= 0 ? props.size : "md";
    var src = ILLUSTRATIONS[style + "-" + color + "-" + size] || ILLUSTRATIONS["cloud-" + color + "-" + size];
    var uid = React.useRef(null);
    if (!uid.current) uid.current = "ill" + (++illSeq);
    var html = React.useMemo(function () { return src.replace(/_1182_\d+/g, "_" + uid.current); }, [src]);
    return h("span", { className: cx("aurora-illustration", "aurora-illustration--" + size, props.className), "aria-hidden": true, dangerouslySetInnerHTML: { __html: html } });
  }

  /* ---------- EmptyState ---------- */
  function EmptyState(props) {
    var size = ["sm", "md", "lg"].indexOf(props.size) >= 0 ? props.size : "sm";
    var visual = null;
    if (props.illustration) {
      var ill = props.illustration === true ? {} : props.illustration;
      visual = h(Illustration, { type: ill.type || "cloud", color: ill.color || "gray", size: size });
    } else if (props.icon !== false) {
      var ic = props.icon || "search-lg";
      visual = h("span", { className: "aurora-empty__icon", "aria-hidden": true }, typeof ic === "string" ? (ICONS[ic] ? Icon(ic) : NavIcon(ic, size === "lg" ? 28 : 24)) : ic);
    }
    var actions = props.actions;
    if (!actions && (props.primaryLabel || props.secondaryLabel)) {
      actions = [
        props.secondaryLabel ? h(Button, { key: "s", hierarchy: "secondary", size: "lg", onClick: props.onSecondary }, props.secondaryLabel) : null,
        props.primaryLabel ? h(Button, { key: "p", hierarchy: "primary", size: "lg", iconLeading: props.primaryIcon === false ? undefined : (props.primaryIcon || Icon("plus")), onClick: props.onPrimary }, props.primaryLabel) : null];
    }
    var T = props.titleAs || "h3";
    return h("div", { className: cx("aurora-empty", "aurora-empty--" + size, props.illustration && "aurora-empty--illustration", props.className), role: props.role },
      h("div", { className: "aurora-empty__content" },
        visual,
        h("div", { className: "aurora-empty__text" },
          props.title ? h(T, { className: "aurora-empty__title" }, props.title) : null,
          props.description ? h("p", { className: "aurora-empty__description" }, props.description) : null)),
      actions ? h("div", { className: "aurora-empty__actions" }, actions) : null);
  }

  /* ---------- Table ---------- */
  Object.assign(ICONS, {
    "edit-05": "M11 4H6.8C5.12 4 4.28 4 3.638 4.327C3.074 4.615 2.615 5.074 2.327 5.638C2 6.28 2 7.12 2 8.8V17.2C2 18.88 2 19.72 2.327 20.362C2.615 20.927 3.074 21.385 3.638 21.673C4.28 22 5.12 22 6.8 22H15.2C16.88 22 17.72 22 18.362 21.673C18.927 21.385 19.385 20.927 19.673 20.362C20 19.72 20 18.88 20 17.2V13M8 16H9.675C10.164 16 10.408 16 10.639 15.945C10.843 15.896 11.038 15.815 11.217 15.705C11.418 15.582 11.591 15.409 11.937 15.063L21.5 5.5C22.328 4.672 22.328 3.328 21.5 2.5C20.672 1.672 19.328 1.672 18.5 2.5L8.937 12.063C8.591 12.409 8.418 12.582 8.295 12.783C8.185 12.962 8.104 13.157 8.055 13.362C8 13.592 8 13.836 8 14.326V16Z",
    "thumbs-up": "M7 22V11M2 13V20C2 21.105 2.895 22 4 22H17.426C18.907 22 20.166 20.92 20.391 19.456L21.468 12.456C21.748 10.639 20.342 9 18.503 9H15C14.448 9 14 8.552 14 8V4.466C14 3.104 12.896 2 11.534 2C11.209 2 10.915 2.191 10.783 2.488L7.264 10.406C7.103 10.767 6.745 11 6.35 11H4C2.895 11 2 11.895 2 13Z",
    "thumbs-down": "M17 2V13M22 9.8V5.2C22 4.08 22 3.52 21.782 3.092C21.59 2.716 21.284 2.41 20.908 2.218C20.48 2 19.92 2 18.8 2H8.118C6.657 2 5.926 2 5.336 2.267C4.815 2.503 4.373 2.882 4.061 3.361C3.707 3.903 3.596 4.626 3.374 6.07L2.851 9.47C2.558 11.375 2.411 12.328 2.694 13.069C2.942 13.72 3.409 14.264 4.014 14.608C4.704 15 5.667 15 7.595 15H8.4C8.96 15 9.24 15 9.454 15.109C9.642 15.205 9.795 15.358 9.891 15.546C10 15.76 10 16.04 10 16.6V19.534C10 20.896 11.104 22 12.466 22C12.791 22 13.085 21.809 13.217 21.512L16.578 13.95C16.73 13.606 16.807 13.434 16.928 13.308C17.035 13.197 17.166 13.112 17.311 13.059C17.475 13 17.663 13 18.04 13H18.8C19.92 13 20.48 13 20.908 12.782C21.284 12.59 21.59 12.284 21.782 11.908C22 11.48 22 10.92 22 9.8Z",
    "face-neutral": "M8 15H16M15 9H15.01M9 9H9.01M22 12C22 17.523 17.523 22 12 22C6.477 22 2 17.523 2 12C2 6.477 6.477 2 12 2C17.523 2 22 6.477 22 12Z"
  });
  var STAR_PATH = "M11.283 3.453C11.513 2.986 11.628 2.753 11.785 2.678C11.921 2.613 12.079 2.613 12.215 2.678C12.372 2.753 12.487 2.986 12.717 3.453L14.904 7.883C14.972 8.021 15.006 8.09 15.056 8.144C15.1 8.191 15.153 8.229 15.211 8.257C15.278 8.287 15.354 8.299 15.506 8.321L20.397 9.036C20.912 9.111 21.17 9.149 21.289 9.274C21.393 9.384 21.441 9.534 21.422 9.684C21.399 9.856 21.212 10.037 20.84 10.4L17.301 13.846C17.191 13.954 17.136 14.008 17.1 14.072C17.069 14.128 17.049 14.19 17.041 14.255C17.032 14.327 17.045 14.403 17.071 14.555L17.906 19.422C17.994 19.936 18.038 20.192 17.955 20.345C17.883 20.477 17.755 20.57 17.607 20.598C17.437 20.629 17.206 20.508 16.745 20.265L12.372 17.966C12.236 17.894 12.168 17.858 12.096 17.844C12.033 17.832 11.967 17.832 11.904 17.844C11.832 17.858 11.764 17.894 11.628 17.966L7.255 20.265C6.794 20.508 6.563 20.629 6.393 20.598C6.245 20.57 6.117 20.477 6.045 20.345C5.962 20.192 6.006 19.936 6.094 19.422L6.929 14.555C6.955 14.403 6.968 14.327 6.959 14.255C6.951 14.19 6.931 14.128 6.9 14.072C6.864 14.008 6.809 13.954 6.699 13.846L3.161 10.4C2.788 10.037 2.601 9.856 2.579 9.684C2.559 9.534 2.608 9.384 2.711 9.274C2.83 9.149 3.088 9.111 3.603 9.036L8.494 8.321C8.646 8.299 8.722 8.287 8.789 8.257C8.847 8.229 8.9 8.191 8.944 8.144C8.994 8.09 9.028 8.021 9.096 7.883L11.283 3.453Z";

  function Table(props) {
    var columns = props.columns || [], rows = props.rows || [];
    var keyOf = function (r, i) { return typeof props.rowKey === "function" ? props.rowKey(r, i) : r[props.rowKey || "id"] != null ? r[props.rowKey || "id"] : i; };
    var ss = React.useState([]), selInner = ss[0], setSelInner = ss[1];
    var selected = props.selectedKeys || selInner;
    var setSelected = function (k) { if (!props.selectedKeys) setSelInner(k); if (props.onSelectionChange) props.onSelectionChange(k); };
    var sortS = React.useState(props.defaultSort || null), sortInner = sortS[0], setSortInner = sortS[1];
    var sort = props.sort !== undefined ? props.sort : sortInner;
    var data = rows;
    if (sort && sort.key && props.sortRows !== false && !props.onSortChange) {
      var col = columns.find(function (c) { return c.key === sort.key; });
      var get = col && col.sortValue ? col.sortValue : function (r) { return r[sort.key]; };
      data = rows.slice().sort(function (a, b) { var x = get(a), y = get(b); var c = x > y ? 1 : x < y ? -1 : 0; return sort.direction === "desc" ? -c : c; });
    }
    var keys = data.map(keyOf);
    var all = keys.length > 0 && keys.every(function (k) { return selected.indexOf(k) >= 0; });
    var some = !all && keys.some(function (k) { return selected.indexOf(k) >= 0; });
    var toggleSort = function (c) {
      var next = !sort || sort.key !== c.key ? { key: c.key, direction: c.defaultDirection || "desc" } : { key: c.key, direction: sort.direction === "desc" ? "asc" : "desc" };
      if (props.sort === undefined) setSortInner(next);
      if (props.onSortChange) props.onSortChange(next);
    };
    var head = h("tr", null,
      props.selectable ? h("th", { className: "aurora-table__th aurora-table__check", scope: "col" },
        h(Checkbox, { size: "md", checked: all, indeterminate: some, onChange: function (c) { setSelected(c ? keys.slice() : []); }, "aria-label": "Select all rows" })) : null,
      columns.map(function (c) {
        var sorted = sort && sort.key === c.key;
        var label = h(React.Fragment, null, h("span", null, c.header), c.help ? h(HelpTip, { tooltip: c.help }) : null,
          c.sortable ? h("span", { className: cx("aurora-table__arrow", !sorted && "is-idle"), "aria-hidden": true }, Icon(sorted && sort.direction === "asc" ? "arrow-up" : "arrow-down")) : null);
        return h("th", { key: c.key, scope: "col", className: cx("aurora-table__th", c.align && "is-" + c.align, c.className), style: c.width ? { width: c.width } : undefined,
            "aria-sort": sorted ? (sort.direction === "asc" ? "ascending" : "descending") : (c.sortable ? "none" : undefined) },
          c.sortable ? h("button", { type: "button", className: "aurora-table__sort", disabled: c.sortDisabled, onClick: function () { toggleSort(c); } }, label) : h("span", { className: "aurora-table__head" }, label));
      }));
    var body = data.map(function (r, i) {
      var k = keys[i], isSel = selected.indexOf(k) >= 0;
      return h("tr", { key: k, className: cx("aurora-table__row", isSel && "is-selected", props.onRowClick && "is-clickable"), "aria-selected": props.selectable ? isSel : undefined,
          onClick: props.onRowClick ? function (e) { if (e.target.closest("button,a,input,label")) return; props.onRowClick(r, e); } : undefined },
        props.selectable ? h("td", { className: "aurora-table__td aurora-table__check" },
          h(Checkbox, { size: "md", checked: isSel, onChange: function (c) { setSelected(c ? selected.concat([k]) : selected.filter(function (x) { return x !== k; })); }, "aria-label": "Select row " + (i + 1) })) : null,
        columns.map(function (c) {
          var v = c.render ? c.render(r, i) : r[c.key];
          return h("td", { key: c.key, className: cx("aurora-table__td", c.lead && "is-lead", c.align && "is-" + c.align, c.className) }, v);
        }));
    });
    return h("div", { className: cx("aurora-table", props.className) },
      props.header || null,
      h("div", { className: "aurora-table__scroll", tabIndex: props.scrollFocusable === false ? undefined : 0, role: "region", "aria-label": props.label || "Table" },
        h("table", { className: "aurora-table__table" },
          props.caption ? h("caption", { className: "aurora-sr-only" }, props.caption) : null,
          h("thead", null, head),
          h("tbody", null, body))),
      !data.length && props.empty ? h("div", { className: "aurora-table__empty" }, props.empty) : null,
      props.footer || null);
  }

  function TableLead(props) {
    var lead = null;
    if (props.avatar || props.initials) lead = h(Avatar, { size: "sm", src: props.avatar, initials: props.initials, alt: "" });
    else if (props.icon) lead = h("span", { className: "aurora-table-lead__icon", "aria-hidden": true }, typeof props.icon === "string" ? Icon(props.icon) : props.icon);
    return h("div", { className: "aurora-table-lead" },
      lead,
      h("div", { className: cx("aurora-table-lead__text", props.badge && "has-badge") },
        h("span", { className: "aurora-table-lead__title" }, props.title),
        props.supporting ? h("span", { className: "aurora-table-lead__supporting" }, props.supporting) : null,
        props.badge ? (typeof props.badge === "string" ? h(Badge, { size: "sm", color: "brand" }, props.badge) : props.badge) : null));
  }

  var RATING = { positive: ["thumbs-up", "Positive"], negative: ["thumbs-down", "Negative"], neutral: ["face-neutral", "Neutral"] };
  function RatingIcon(props) {
    var v = RATING[props.value] ? props.value : "neutral";
    return h("span", { className: "aurora-rating aurora-rating--" + v, role: "img", "aria-label": props.label || RATING[v][1] + " rating" }, Icon(RATING[v][0]));
  }

  function StarRating(props) {
    var max = props.max || 5, value = props.value || 0;
    var hs = React.useState(null), hover = hs[0], setHover = hs[1];
    var shown = hover != null ? hover : value;
    var stars = [];
    for (var i = 1; i <= max; i++) {
      var on = i <= Math.round(shown);
      var star = h("svg", { viewBox: "0 0 24 24", width: 20, height: 20, "aria-hidden": true }, h("path", { d: STAR_PATH }));
      if (props.onChange) {
        (function (n) {
          stars.push(h("button", { key: i, type: "button", role: "radio", "aria-checked": n === value, "aria-label": n + " of " + max, className: cx("aurora-star", on && "is-on"),
            onMouseEnter: function () { setHover(n); }, onMouseLeave: function () { setHover(null); }, onClick: function () { props.onChange(n); } }, star));
        })(i);
      } else stars.push(h("span", { key: i, className: cx("aurora-star", on && "is-on") }, star));
    }
    return props.onChange
      ? h("div", { className: "aurora-stars", role: "radiogroup", "aria-label": props.label || "Rating" }, stars)
      : h("div", { className: "aurora-stars", role: "img", "aria-label": (props.label ? props.label + ": " : "") + value + " out of " + max }, stars);
  }

  /* ---------- Messaging: Message, ActivityLog, MessageInput, ChatThread ---------- */
  Object.assign(ICONS, {
    "dots-vertical": "M12 13C12.552 13 13 12.552 13 12C13 11.448 12.552 11 12 11C11.448 11 11 11.448 11 12C11 12.552 11.448 13 12 13ZM12 6C12.552 6 13 5.552 13 5C13 4.448 12.552 4 12 4C11.448 4 11 4.448 11 5C11 5.552 11.448 6 12 6ZM12 20C12.552 20 13 19.552 13 19C13 18.448 12.552 18 12 18C11.448 18 11 18.448 11 19C11 19.552 11.448 20 12 20Z",
    "paperclip": "M21.153 10.9L12.137 19.915C10.087 21.965 6.763 21.965 4.712 19.915C2.662 17.865 2.662 14.541 4.712 12.491L13.728 3.475C15.095 2.108 17.311 2.108 18.678 3.475C20.044 4.842 20.044 7.058 18.678 8.425L10.016 17.087C9.332 17.77 8.224 17.77 7.541 17.087C6.857 16.403 6.857 15.295 7.541 14.612L15.142 7.01",
    "send-03": "M10.5 12H5M4.916 12.291L2.581 19.266C2.397 19.814 2.306 20.088 2.372 20.257C2.429 20.403 2.551 20.515 2.703 20.557C2.877 20.605 3.141 20.487 3.668 20.25L20.379 12.73C20.894 12.498 21.151 12.382 21.23 12.222C21.299 12.082 21.299 11.918 21.23 11.778C21.151 11.618 20.894 11.502 20.379 11.27L3.65 3.742C3.124 3.506 2.862 3.388 2.687 3.436C2.536 3.478 2.413 3.589 2.356 3.735C2.29 3.904 2.38 4.177 2.562 4.724L4.916 11.817C4.947 11.911 4.963 11.958 4.969 12.006C4.975 12.049 4.975 12.092 4.969 12.135C4.963 12.183 4.947 12.229 4.916 12.291Z"
  });
  var FILE_COLORS = { pdf: "var(--utility-error-600)", doc: "#155eef", docx: "#155eef", xls: "var(--utility-success-600)", xlsx: "var(--utility-success-600)", csv: "var(--utility-success-600)", ppt: "var(--utility-orange-500)", pptx: "var(--utility-orange-500)", zip: "var(--utility-gray-blue-500)", fig: "var(--utility-purple-500)", png: "var(--utility-pink-500)", jpg: "var(--utility-pink-500)", jpeg: "var(--utility-pink-500)", svg: "var(--utility-pink-500)", mp4: "var(--utility-blue-500)" };
  function FileTypeIcon(props) {
    var ext = (props.type || String(props.name || "").split(".").pop() || "").toLowerCase().slice(0, 4);
    var label = ext.toUpperCase();
    var w = Math.max(18, label.length * 6.6 + 6);
    return h("svg", { className: "aurora-filetype", width: 40, height: 40, viewBox: "0 0 40 40", fill: "none", "aria-hidden": true },
      h("path", { className: "aurora-filetype__page", d: "M7.75 4C7.75 2.205 9.205 0.75 11 0.75H27C27.121 0.75 27.238 0.798 27.323 0.884L36.116 9.677C36.202 9.762 36.25 9.879 36.25 10V36C36.25 37.795 34.795 39.25 33 39.25H11C9.205 39.25 7.75 37.795 7.75 36V4Z", strokeWidth: 1.5 }),
      h("path", { className: "aurora-filetype__fold", d: "M27 0.5V6C27 8.209 28.791 10 31 10H36.5", strokeWidth: 1.5 }),
      label ? h("rect", { x: 1, y: 18, width: w, height: 16, rx: 2, style: { fill: FILE_COLORS[ext] || "var(--utility-gray-blue-500)" } }) : null,
      label ? h("text", { x: 1 + w / 2, y: 29.5, textAnchor: "middle", className: "aurora-filetype__label" }, label) : null);
  }

  function MessageMenu(props) {
    var s = React.useState(false), open = s[0], setOpen = s[1];
    var ref = React.useRef(null);
    useDismiss(ref, open, function () { setOpen(false); });
    React.useEffect(function () { if (open && ref.current) { var f = ref.current.querySelector('[role="menuitem"]'); if (f) f.focus(); } }, [open]);
    var items = props.actions || [];
    if (!items.length) return null;
    var rows = [];
    items.forEach(function (a, i) {
      if (i > 0 && a.destructive && !items[i - 1].destructive) rows.push(h("div", { key: "d" + i, className: "aurora-menu__divider", role: "separator" }));
      rows.push(h("button", { key: a.id, type: "button", role: "menuitem", className: cx("aurora-menu__item", a.destructive && "is-destructive"),
        onClick: function (e) { setOpen(false); if (props.onAction) props.onAction(a.id, e); } }, h("span", { className: "aurora-menu__text" }, h("span", { className: "aurora-menu__label" }, a.label))));
    });
    return h("span", { className: "aurora-msg__menu", ref: ref },
      h("button", { type: "button", className: cx("aurora-msg__dots", open && "is-open"), "aria-label": props.label || "Message options", "aria-haspopup": "menu", "aria-expanded": open, onClick: function () { setOpen(!open); } }, Icon("dots-vertical")),
      open ? h("div", { role: "menu", className: "aurora-menu aurora-msg__dropdown", onKeyDown: menuKeys }, rows) : null);
  }

  function Message(props) {
    var sent = props.direction === "sent";
    var type = props.type || (props.typing ? "typing" : props.feedback ? "feedback" : props.images ? (props.images.length > 1 ? "images" : "image") : props.attachment ? "attachment" : "text");
    var author = props.author || {};
    var bubbleCls = cx("aurora-msg__bubble", sent && "is-sent");
    var body;
    if (type === "typing") {
      body = h("div", { className: cx(bubbleCls, "aurora-msg__typing"), role: "status", "aria-label": (author.name || "Someone") + " is typing" }, h("span"), h("span"), h("span"));
    } else if (type === "attachment") {
      var at = props.attachment || {};
      var inner = [h(FileTypeIcon, { key: "i", name: at.name, type: at.type }), h("span", { key: "t", className: "aurora-msg__file" },
        h("span", { className: "aurora-msg__file-name" }, at.name), at.size ? h("span", { className: "aurora-msg__file-size" }, fmtSize(at.size)) : null)];
      body = at.href || props.onAttachmentClick
        ? h(at.href ? "a" : "button", { className: cx(bubbleCls, "aurora-msg__attachment"), href: at.href, type: at.href ? undefined : "button", download: at.href ? "" : undefined, onClick: props.onAttachmentClick }, inner)
        : h("div", { className: cx(bubbleCls, "aurora-msg__attachment") }, inner);
    } else if (type === "image") {
      var im = props.images[0];
      body = h("div", { className: cx(bubbleCls, "aurora-msg__image-wrap") },
        h("button", { type: "button", className: "aurora-msg__image", onClick: function () { if (props.onImageClick) props.onImageClick(im, 0); }, "aria-label": "Open " + (im.name || "image") },
          h("img", { src: im.src, alt: im.alt || "" }), h("span", { className: "aurora-msg__image-hover", "aria-hidden": true }, Icon("eye"))),
        im.name ? h("span", { className: "aurora-msg__caption" }, im.name) : null,
        props.imageActions ? h("div", { className: "aurora-msg__image-actions" }, props.imageActions) : null);
    } else if (type === "images") {
      var list = props.images, extra = list.length - 4;
      body = h("div", { className: cx("aurora-msg__grid", sent && "is-sent") }, list.slice(0, 4).map(function (im, i) {
        var more = i === 3 && extra > 0;
        return h("button", { key: i, type: "button", className: cx(bubbleCls, "aurora-msg__tile", i === 0 && "is-first"), onClick: function () { if (props.onImageClick) props.onImageClick(im, i); },
            "aria-label": more ? "Open " + (extra + 1) + " more images" : "Open " + (im.name || "image " + (i + 1)) },
          h("img", { src: im.src, alt: "" }), more ? h("span", { className: "aurora-msg__more" }, "+" + extra) : h("span", { className: "aurora-msg__image-hover", "aria-hidden": true }, Icon("eye")));
      }));
    } else if (type === "feedback") {
      var fb = props.feedback || {};
      var comments = fb.comments || [];
      var shown = fb.max && comments.length > fb.max && !fb.expanded ? comments.slice(0, fb.max) : comments;
      body = h("div", { className: cx(bubbleCls, "aurora-msg__feedback") },
        h("div", { className: "aurora-msg__fb-thumb" },
          fb.image ? h("img", { src: fb.image, alt: "" }) : null,
          fb.onOpen ? h(Button, { hierarchy: "primary", size: "sm", onClick: fb.onOpen }, fb.actionLabel || "Feedback") : null),
        h("div", { className: "aurora-msg__fb-body" },
          fb.filename ? h("p", { className: "aurora-msg__fb-file" }, fb.filename) : null,
          h("ol", { className: "aurora-msg__fb-list" }, shown.map(function (c, i) {
            return h("li", { key: i, className: cx("aurora-msg__fb-item", c.resolved && "is-resolved") },
              h(Badge, { size: "sm", color: c.resolved ? "success" : "purple" }, c.number || i + 1),
              h("span", { className: "aurora-msg__fb-text" }, c.text, c.resolved ? h("span", { className: "aurora-sr-only" }, " (resolved)") : null));
          })),
          fb.onShowMore && comments.length > shown.length ? h(Button, { hierarchy: "link-color", size: "sm", iconTrailing: Icon("chevron-down"), onClick: fb.onShowMore }, fb.moreLabel || "Show more") : null));
    } else {
      body = h("div", { className: bubbleCls }, h("div", { className: "aurora-msg__text" }, props.children));
    }
    var name = type === "feedback" ? (props.feedbackTitle || (author.name ? author.name + " left feedback" : "Feedback")) : author.name;
    var meta = h("div", { className: "aurora-msg__meta" },
      !sent && name ? h("span", { className: cx("aurora-msg__name", type === "feedback" && "is-strong") }, name) : null,
      props.time && type !== "typing" ? h("time", { className: "aurora-msg__time", dateTime: props.dateTime }, props.time) : null,
      props.edited ? h("span", { className: "aurora-msg__time" }, "(Edited)") : null,
      type !== "typing" ? h(MessageMenu, { actions: props.actions, onAction: props.onAction }) : null);
    return h("div", { className: cx("aurora-msg", sent ? "aurora-msg--sent" : "aurora-msg--received", "aurora-msg--" + type, props.className) },
      !sent ? h("span", { className: "aurora-msg__avatar" }, h(Avatar, { size: "xs", src: author.avatar, initials: author.initials, alt: "" })) : null,
      h("div", { className: "aurora-msg__content" }, meta, body));
  }

  function ActivityLog(props) {
    var items = props.items || [];
    var max = props.max || 3;
    var es = React.useState(false), exp = es[0], setExp = es[1];
    var expanded = props.expanded != null ? props.expanded : exp;
    var shown = expanded ? items : items.slice(0, max);
    return h("div", { className: cx("aurora-activity", props.className) },
      h("ul", { className: "aurora-activity__list" }, shown.map(function (it, i) {
        return h("li", { key: it.id || i, className: "aurora-activity__item" },
          h("span", { className: "aurora-activity__text" }, it.text),
          it.time ? h("time", { className: "aurora-activity__time", dateTime: it.dateTime }, it.time) : null);
      })),
      items.length > max ? h(Button, { hierarchy: "link", size: "sm", iconTrailing: Icon(expanded ? "chevron-down" : "chevron-down"), className: cx("aurora-activity__more", expanded && "is-expanded"), "aria-expanded": expanded,
        onClick: function () { if (props.onExpandedChange) props.onExpandedChange(!expanded); if (props.expanded == null) setExp(!expanded); } }, expanded ? (props.lessLabel || "Show less") : (props.moreLabel || "Show more")) : null);
  }

  function MessageInput(props) {
    var vs = React.useState(""), inner = vs[0], setInner = vs[1];
    var value = props.value !== undefined ? props.value : inner;
    var setValue = function (v) { if (props.value === undefined) setInner(v); if (props.onChange) props.onChange(v); };
    var files = props.files || [];
    var fileRef = React.useRef(null);
    var editing = !!props.editing;
    var send = function () {
      if (props.disabled || (!String(value).trim() && !files.length)) return;
      if (props.onSend) props.onSend(value, files);
      if (props.value === undefined && !editing) setInner("");
    };
    var attach = h(Button, { hierarchy: "secondary", size: "lg", iconOnly: Icon("paperclip"), "aria-label": props.attachLabel || "Attach files", disabled: props.disabled,
      onClick: function () { if (props.onAttach) props.onAttach(); else if (fileRef.current) fileRef.current.click(); } });
    return h("div", { className: cx("aurora-msg-input", editing && "is-editing", props.className) },
      h("div", { className: "aurora-msg-input__row" },
        h(Textarea, { className: "aurora-msg-input__field", "aria-label": props.label || (editing ? "Edit message" : "Message"), placeholder: props.placeholder || "Send a message...", value: value, disabled: props.disabled,
          toolbar: props.toolbar != null ? props.toolbar : (editing || files.length > 0), activeFormats: props.activeFormats, onFormat: props.onFormat, rows: 3,
          onChange: function (v) { setValue(v); },
          onKeyDown: function (e) { if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) { e.preventDefault(); send(); } else if (e.key === "Escape" && editing && props.onCancelEdit) props.onCancelEdit(); } }),
        h("div", { className: "aurora-msg-input__buttons" },
          editing ? h(Button, { hierarchy: "secondary", size: "lg", iconOnly: Icon("x-close"), "aria-label": props.cancelLabel || "Cancel editing", onClick: props.onCancelEdit }) : null,
          attach,
          h(Button, { hierarchy: "primary", size: "lg", iconOnly: Icon("send-03"), "aria-label": props.sendLabel || (editing ? "Save message" : "Send message"), disabled: props.disabled, onClick: send })),
        h("input", { ref: fileRef, type: "file", hidden: true, multiple: true, tabIndex: -1, onChange: function (e) { var l = Array.prototype.slice.call(e.target.files || []); if (l.length && props.onFiles) props.onFiles(l); e.target.value = ""; } })),
      files.length ? h("div", { className: "aurora-msg-input__files" },
        props.onRemoveAllFiles ? h(Button, { hierarchy: "link", size: "sm", destructive: true, className: "aurora-msg-input__clear", onClick: props.onRemoveAllFiles }, props.removeAllLabel || "Delete all") : null,
        h("div", { className: "aurora-msg-input__grid" }, files.map(function (f, i) {
          return h(FileUploadItem, Object.assign({ key: f.id || i, showSize: false }, f, { onRemove: props.onRemoveFile ? function () { props.onRemoveFile(f, i); } : undefined }));
        }))) : null);
  }

  function ChatThread(props) {
    var ref = React.useRef(null);
    var count = React.Children.count(props.children);
    React.useEffect(function () { if (ref.current && props.autoScroll !== false) ref.current.scrollTop = ref.current.scrollHeight; }, [count]);
    return h("section", { className: cx("aurora-chat", props.className), "aria-label": props.label || "Conversation", style: props.height ? { height: props.height } : undefined },
      h("div", { className: "aurora-chat__scroll", ref: ref, role: "log", "aria-live": "polite", tabIndex: 0 }, h("div", { className: "aurora-chat__list" }, props.children)),
      props.input || null);
  }

  var DOTS_DRAG = "M 10,12 C 10,12.55 9.5523,13 9,13 C 8.4477,13 8,12.55 8,12 C 8,11.45 8.4477,11 9,11 C 9.5523,11 10,11.45 10,12 Z M 10,5 C 10,5.55 9.5523,6 9,6 C 8.4477,6 8,5.55 8,5 C 8,4.45 8.4477,4 9,4 C 9.5523,4 10,4.45 10,5 Z M 10,19 C 10,19.55 9.5523,20 9,20 C 8.4477,20 8,19.55 8,19 C 8,18.45 8.4477,18 9,18 C 9.5523,18 10,18.45 10,19 Z M 17,12 C 17,12.55 16.5523,13 16,13 C 15.4477,13 15,12.55 15,12 C 15,11.45 15.4477,11 16,11 C 16.5523,11 17,11.45 17,12 Z M 17,5 C 17,5.55 16.5523,6 16,6 C 15.4477,6 15,5.55 15,5 C 15,4.45 15.4477,4 16,4 C 16.5523,4 17,4.45 17,5 Z M 17,19 C 17,19.55 16.5523,20 16,20 C 15.4477,20 15,19.55 15,19 C 15,18.45 15.4477,18 16,18 C 16.5523,18 17,18.45 17,19 Z";
  /* DivSlider: the vertical drag handle between two panes. Reports the first pane's share of the container, in %. */
  function DivSlider(props) {
    var min = props.min == null ? 20 : props.min, max = props.max == null ? 80 : props.max;
    var st = React.useState(props.defaultValue == null ? 50 : props.defaultValue);
    var value = props.value == null ? st[0] : props.value;
    var ref = React.useRef(null);
    var clamp = function (v) { return Math.min(max, Math.max(min, Math.round(v))); };
    var set = function (v) { v = clamp(v); if (props.value == null) st[1](v); if (props.onChange) props.onChange(v); };
    var container = function () { return (props.containerRef && props.containerRef.current) || (ref.current && ref.current.parentElement); };
    function onPointerDown(e) {
      if (props.disabled || e.button !== 0) return;
      var el = e.currentTarget, box = container(); if (!box) return;
      e.preventDefault(); el.setPointerCapture(e.pointerId);
      box.classList.add("aurora-divslider-dragging");
      function move(ev) { var r = box.getBoundingClientRect(); set((ev.clientX - r.left) / r.width * 100); }
      function up() { box.classList.remove("aurora-divslider-dragging"); el.removeEventListener("pointermove", move); el.removeEventListener("pointerup", up); el.removeEventListener("pointercancel", up); }
      el.addEventListener("pointermove", move); el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
    }
    function onKeyDown(e) {
      if (props.disabled) return;
      var step = e.shiftKey ? 10 : (props.step || 2), v = null;
      if (e.key === "ArrowLeft") v = value - step; else if (e.key === "ArrowRight") v = value + step;
      else if (e.key === "Home") v = min; else if (e.key === "End") v = max;
      if (v !== null) { e.preventDefault(); set(v); }
    }
    var text = props.formatValue ? props.formatValue(value) : value + "%";
    return h("div", { ref: ref, className: cx("aurora-divslider", props.disabled && "is-disabled", props.className), role: "separator", "aria-orientation": "vertical",
        "aria-label": props.label || "Resize panels", "aria-valuemin": min, "aria-valuemax": max, "aria-valuenow": value, "aria-valuetext": text,
        "aria-disabled": props.disabled || undefined, tabIndex: props.disabled ? -1 : 0, onPointerDown: onPointerDown, onKeyDown: onKeyDown,
        onDoubleClick: function () { if (!props.disabled && props.resetValue != null) set(props.resetValue); },
        title: props.disabled ? undefined : (props.resetValue != null ? "Drag to resize. Double-click to reset." : "Drag to resize.") },
      h("span", { className: "aurora-divslider__rule" }),
      h("svg", { className: "aurora-divslider__dots", viewBox: "0 0 24 24", fill: "none", "aria-hidden": true },
        h("path", { d: DOTS_DRAG, stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" })),
      h("span", { className: "aurora-divslider__rule" }));
  }

  /* ---------- Badge groups: request status, complexity, account (Requests file) ---------- */
  var TAG_ICONS = {
    "sunset": "M 4,18 L 2,18 M 6.314,12.314 L 4.9,10.9 M 17.686,12.314 L 19.1,10.9 M 22,18 L 20,18 M 7,18 C 7,15.239 9.239,13 12,13 C 14.761,13 17,15.239 17,18 M 22,22 L 2,22 M 8,5 L 12,9 L 16,5 M 12,9 L 12,2",
    "x-circle": "M 15,9 L 9,15 M 9,9 L 15,15 M 22,12 C 22,17.52 17.523,22 12,22 C 6.477,22 2,17.52 2,12 C 2,6.48 6.477,2 12,2 C 17.523,2 22,6.48 22,12 Z",
    "columns-01": "M 6.2,3 L 6.8,3 C 7.9201,3 8.4802,3 8.908,3.218 C 9.2843,3.41 9.5903,3.716 9.782,4.092 C 10,4.52 10,5.08 10,6.2 L 10,17.8 C 10,18.92 10,19.48 9.782,19.908 C 9.5903,20.284 9.2843,20.59 8.908,20.782 C 8.4802,21 7.9201,21 6.8,21 L 6.2,21 C 5.0799,21 4.5198,21 4.092,20.782 C 3.7157,20.59 3.4097,20.284 3.218,19.908 C 3,19.48 3,18.92 3,17.8 L 3,6.2 C 3,5.08 3,4.52 3.218,4.092 C 3.4097,3.716 3.7157,3.41 4.092,3.218 C 4.5198,3 5.0799,3 6.2,3 Z M 17.2,3 L 17.8,3 C 18.9201,3 19.4802,3 19.908,3.218 C 20.2843,3.41 20.5903,3.716 20.782,4.092 C 21,4.52 21,5.08 21,6.2 L 21,17.8 C 21,18.92 21,19.48 20.782,19.908 C 20.5903,20.284 20.2843,20.59 19.908,20.782 C 19.4802,21 18.9201,21 17.8,21 L 17.2,21 C 16.0799,21 15.5198,21 15.092,20.782 C 14.7157,20.59 14.4097,20.284 14.218,19.908 C 14,19.48 14,18.92 14,17.8 L 14,6.2 C 14,5.08 14,4.52 14.218,4.092 C 14.4097,3.716 14.7157,3.41 15.092,3.218 C 15.5198,3 16.0799,3 17.2,3 Z",
    "check-verified-02": "M 9,12 L 11,14 L 15.5,9.5 M 17.9012,5 C 18.1071,5.5 18.5024,5.89 19.0001,6.1 L 20.7452,6.82 C 21.2433,7.03 21.639,7.42 21.8453,7.92 C 22.0516,8.42 22.0516,8.98 21.8453,9.48 L 21.1229,11.22 C 20.9165,11.72 20.9162,12.28 21.1236,12.78 L 21.8447,14.52 C 21.9469,14.77 21.9996,15.03 21.9996,15.3 C 21.9997,15.57 21.9471,15.83 21.8449,16.08 C 21.7427,16.32 21.5929,16.55 21.4041,16.74 C 21.2152,16.93 20.991,17.08 20.7443,17.18 L 19.0004,17.9 C 18.5023,18.11 18.1065,18.5 17.8998,19 L 17.1769,20.75 C 16.9706,21.24 16.575,21.64 16.0769,21.85 C 15.5789,22.05 15.0193,22.05 14.5212,21.85 L 12.7773,21.12 C 12.2792,20.92 11.7198,20.92 11.2221,21.12 L 9.4769,21.85 C 8.9791,22.05 8.42,22.05 7.9224,21.85 C 7.4247,21.64 7.0293,21.24 6.8228,20.75 L 6.0997,19 C 5.8938,18.5 5.4985,18.11 5.0008,17.9 L 3.2557,17.18 C 2.7578,16.97 2.3623,16.58 2.1559,16.08 C 1.9495,15.58 1.9492,15.02 2.1551,14.52 L 2.8775,12.78 C 3.0833,12.28 3.0828,11.72 2.8763,11.22 L 2.155,9.48 C 2.0527,9.23 2,8.97 2,8.7 C 2,8.43 2.0525,8.17 2.1547,7.92 C 2.2569,7.67 2.4067,7.45 2.5956,7.26 C 2.7844,7.07 3.0086,6.92 3.2554,6.82 L 4.9993,6.1 C 5.4969,5.89 5.8925,5.5 6.0993,5 L 6.8222,3.25 C 7.0285,2.76 7.4242,2.36 7.9222,2.15 C 8.4203,1.95 8.9799,1.95 9.4779,2.15 L 11.2218,2.88 C 11.7199,3.08 12.2793,3.08 12.7771,2.88 L 14.523,2.16 C 15.021,1.95 15.5804,1.95 16.0784,2.16 C 16.5763,2.36 16.972,2.76 17.1783,3.26 L 17.9014,5 L 17.9012,5 Z",
    "plus-circle": "M 12,8 L 12,16 M 8,12 L 16,12 M 22,12 C 22,17.52 17.523,22 12,22 C 6.477,22 2,17.52 2,12 C 2,6.48 6.477,2 12,2 C 17.523,2 22,6.48 22,12 Z",
    "user-02": "M 4.2158,18.906 C 6.0106,16.531 8.8298,15 11.9999,15 C 15.1699,15 17.9891,16.531 19.7839,18.906 C 20.1701,19.417 20.3633,19.673 20.357,20.018 C 20.3521,20.285 20.1845,20.622 19.9745,20.787 C 19.7027,21 19.326,21 18.5726,21 L 5.4271,21 C 4.6737,21 4.297,21 4.0252,20.787 C 3.8152,20.622 3.6476,20.285 3.6427,20.018 C 3.6364,19.673 3.8296,19.417 4.2158,18.906 Z M 16.4999,7.5 C 16.4999,9.985 14.4851,12 11.9999,12 C 9.5146,12 7.4999,9.985 7.4999,7.5 C 7.4999,5.015 9.5146,3 11.9999,3 C 14.4851,3 16.4999,5.015 16.4999,7.5 Z",
    "slash-octagon": "M 4.93,4.93 L 19.07,19.07 M 2,8.523 L 2,15.477 C 2,15.722 2,15.844 2.028,15.959 C 2.052,16.061 2.093,16.159 2.147,16.248 C 2.209,16.349 2.296,16.436 2.469,16.609 L 7.391,21.531 C 7.564,21.704 7.651,21.791 7.752,21.853 C 7.841,21.907 7.939,21.948 8.041,21.972 C 8.156,22 8.278,22 8.523,22 L 15.477,22 C 15.722,22 15.844,22 15.959,21.972 C 16.061,21.948 16.159,21.907 16.248,21.853 C 16.349,21.791 16.436,21.704 16.609,21.531 L 21.531,16.609 C 21.704,16.436 21.791,16.349 21.853,16.248 C 21.907,16.159 21.948,16.061 21.972,15.959 C 22,15.844 22,15.722 22,15.477 L 22,8.523 C 22,8.278 22,8.156 21.972,8.041 C 21.948,7.939 21.907,7.841 21.853,7.752 C 21.791,7.651 21.704,7.564 21.531,7.391 L 16.609,2.469 C 16.436,2.296 16.349,2.209 16.248,2.147 C 16.159,2.093 16.061,2.052 15.959,2.028 C 15.844,2 15.722,2 15.477,2 L 8.523,2 C 8.278,2 8.156,2 8.041,2.028 C 7.939,2.052 7.841,2.093 7.752,2.147 C 7.651,2.209 7.564,2.296 7.391,2.469 L 2.469,7.391 C 2.296,7.564 2.209,7.651 2.147,7.752 C 2.093,7.841 2.052,7.939 2.028,8.041 C 2,8.156 2,8.278 2,8.523 Z",
    "tool-02": "M 6,6 L 10.5,10.5 M 6,6 L 3,6 L 2,3 L 3,2 L 6,3 L 6,6 Z M 19.259,2.74 L 16.631,5.37 C 16.235,5.76 16.037,5.96 15.963,6.19 C 15.898,6.39 15.898,6.61 15.963,6.81 C 16.037,7.04 16.235,7.24 16.631,7.63 L 16.869,7.87 C 17.265,8.26 17.463,8.46 17.691,8.54 C 17.892,8.6 18.108,8.6 18.309,8.54 C 18.537,8.46 18.735,8.26 19.131,7.87 L 21.589,5.41 C 21.854,6.05 22,6.76 22,7.5 C 22,10.54 19.538,13 16.5,13 C 16.134,13 15.776,12.96 15.43,12.9 C 14.944,12.8 14.701,12.75 14.553,12.77 C 14.397,12.78 14.319,12.81 14.181,12.88 C 14.05,12.95 13.919,13.08 13.657,13.34 L 6.5,20.5 C 5.672,21.33 4.328,21.33 3.5,20.5 C 2.672,19.67 2.672,18.33 3.5,17.5 L 10.657,10.34 C 10.919,10.08 11.05,9.95 11.12,9.82 C 11.194,9.68 11.218,9.6 11.233,9.45 C 11.248,9.3 11.2,9.06 11.104,8.57 C 11.036,8.22 11,7.87 11,7.5 C 11,4.46 13.462,2 16.5,2 C 17.506,2 18.448,2.27 19.259,2.74 Z M 12,15 L 17.5,20.5 C 18.328,21.33 19.672,21.33 20.5,20.5 C 21.328,19.67 21.328,18.33 20.5,17.5 L 15.975,12.98 C 15.655,12.94 15.343,12.89 15.041,12.8 C 14.652,12.7 14.225,12.78 13.94,13.06 L 12,15 Z"
  };
  function tagIcon(name) { return h("svg", { viewBox: "0 0 24 24", fill: "none" }, h("path", { d: TAG_ICONS[name], stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" })); }
  var REQUEST_STATUSES = [
    { value: "scheduling", label: "Scheduling", group: "active", solid: true, description: "The request is being scheduled because an active slot is now available." },
    { value: "scheduled", label: "Scheduled", group: "active", solid: true, description: "Work on the request has begun and is actively being produced." },
    { value: "ready-for-review", label: "Ready for review", group: "active", solid: true, description: "Designs have been delivered and are awaiting client approval." },
    { value: "response-needed", label: "Response needed", group: "active", solid: true, description: "The request requires client information or action in order to be fully completed, but there is enough information to start." },
    { value: "revising", label: "Revising", group: "active", solid: true, description: "Revisions are currently being made based on submitted feedback." },
    { value: "resizing", label: "Resizing", group: "active", solid: true, description: "The design is being reformatted into the requested dimensions." },
    { value: "redesigning", label: "Redesigning", group: "active", solid: true, description: "The design is being redesigned because the customer was not satisfied with the first round." },
    { value: "archived", label: "Archived", group: "inactive", color: "gray", description: "The request has been archived and stored for recordkeeping, with no further action expected." },
    { value: "scoping", label: "Scoping", group: "inactive", color: "blue-light", description: "The request is being scoped by a Design Leader before entering the queue or active work." },
    { value: "details-needed", label: "Details needed", group: "inactive", color: "warning", description: "Additional information is required from the client before the request can be scheduled or added to the queue." },
    { value: "paused", label: "Paused", group: "inactive", color: "error", description: "The request is temporarily on hold to free an active slot and can be resumed later." },
    { value: "queued", label: "Queued", group: "inactive", color: "purple", description: "The request has been added to the queue and will be worked on when an active slot is available." },
    { value: "completed", label: "Completed", group: "inactive", color: "gray", description: "The request has been approved and finalized, releasing its active slot." }];
  var COMPLEXITY_LEVELS = [
    { value: "basic", label: "Basic", color: "success" },
    { value: "average", label: "Average", color: "warning" },
    { value: "complex", label: "Complex", color: "error" }];
  var ACCOUNT_STATUSES = [
    { value: "new", label: "New", color: "blue", icon: "plus-circle" },
    { value: "kickstarter", label: "Kickstarter", color: "purple", icon: "check-verified-02" },
    { value: "concierge", label: "Concierge", color: "success", icon: "user-02" },
    { value: "maintenance", label: "Maintenance", color: "pink", icon: "tool-02" },
    { value: "sunset", label: "Sunset", color: "orange", icon: "sunset" },
    { value: "paused", label: "Paused", color: "warning", icon: "columns-01" },
    { value: "pending-cancellation", label: "Pending cancellation", color: "error", icon: "slash-octagon" },
    { value: "cancelled", label: "Cancelled", color: "error", icon: "x-circle" }];
  function findTag(list, v) { for (var i = 0; i < list.length; i++) if (list[i].value === v) return list[i]; return null; }
  function tagRest(props) { return { size: props.size || "sm", iconTrailing: props.iconTrailing, onRemove: props.onRemove, removeLabel: props.removeLabel }; }
  function RequestStatusBadge(props) {
    var s = findTag(REQUEST_STATUSES, props.status) || REQUEST_STATUSES[11];
    return h(Badge, Object.assign(tagRest(props), { color: s.solid ? "gray" : s.color,
      className: cx("aurora-tag", s.solid && "aurora-tag--solid aurora-tag--" + s.value, props.className) }), props.children || s.label);
  }
  RequestStatusBadge.statuses = REQUEST_STATUSES;
  function ComplexityBadge(props) {
    var c = findTag(COMPLEXITY_LEVELS, props.complexity) || COMPLEXITY_LEVELS[0];
    return h(Badge, Object.assign(tagRest(props), { color: c.color, className: cx("aurora-tag", props.className) }), props.children || c.label);
  }
  ComplexityBadge.levels = COMPLEXITY_LEVELS;
  function AccountBadge(props) {
    var a = findTag(ACCOUNT_STATUSES, props.status) || ACCOUNT_STATUSES[0];
    return h(Badge, Object.assign(tagRest(props), { color: a.color, iconLeading: props.icon === false ? undefined : tagIcon(a.icon), className: cx("aurora-tag", props.className) }), props.children || a.label);
  }
  AccountBadge.statuses = ACCOUNT_STATUSES;

  window.Aurora = {

 Button: Button, Alert: Alert, PageHeader: PageHeader, SectionFooter: SectionFooter, Breadcrumbs: Breadcrumbs, Avatar: Avatar, AvatarGroup: AvatarGroup, Badge: Badge, Checkbox: Checkbox, Radio: Radio, ContentDivider: ContentDivider, Pagination: Pagination, PaginationDots: PaginationDots, Input: Input, Textarea: Textarea, Select: Select, ProgressBar: ProgressBar, Slider: Slider, Tabs: Tabs, Toggle: Toggle, Tooltip: Tooltip, SidebarMenu: SidebarMenu, TopbarNavigation: TopbarNavigation, Search: Search, SearchTrigger: SearchTrigger, LoadingIndicator: LoadingIndicator, Modal: Modal, ModalActions: ModalActions, MetricItem: MetricItem, AccountMenu: AccountMenu, NotificationsPanel: NotificationsPanel, DatePicker: DatePicker, FileUpload: FileUpload, FileUploadItem: FileUploadItem, Illustration: Illustration, EmptyState: EmptyState, Table: Table, TableLead: TableLead, RatingIcon: RatingIcon, StarRating: StarRating, Message: Message, ActivityLog: ActivityLog, MessageInput: MessageInput, ChatThread: ChatThread, FileTypeIcon: FileTypeIcon, DivSlider: DivSlider, RequestStatusBadge: RequestStatusBadge, ComplexityBadge: ComplexityBadge, AccountBadge: AccountBadge };
})();
