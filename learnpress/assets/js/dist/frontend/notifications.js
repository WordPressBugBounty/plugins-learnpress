/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./assets/src/js/utils.js"
/*!********************************!*\
  !*** ./assets/src/js/utils.js ***!
  \********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   debounce: () => (/* binding */ debounce),
/* harmony export */   eventHandlers: () => (/* binding */ eventHandlers),
/* harmony export */   fullScreenView: () => (/* binding */ fullScreenView),
/* harmony export */   getDataOfForm: () => (/* binding */ getDataOfForm),
/* harmony export */   getFieldKeysOfForm: () => (/* binding */ getFieldKeysOfForm),
/* harmony export */   initNavTabsToCenter: () => (/* binding */ initNavTabsToCenter),
/* harmony export */   listenElementCreated: () => (/* binding */ listenElementCreated),
/* harmony export */   listenElementViewed: () => (/* binding */ listenElementViewed),
/* harmony export */   lpAddQueryArgs: () => (/* binding */ lpAddQueryArgs),
/* harmony export */   lpAjaxParseJsonOld: () => (/* binding */ lpAjaxParseJsonOld),
/* harmony export */   lpClassName: () => (/* binding */ lpClassName),
/* harmony export */   lpFetchAPI: () => (/* binding */ lpFetchAPI),
/* harmony export */   lpGetCurrentURLNoParam: () => (/* binding */ lpGetCurrentURLNoParam),
/* harmony export */   lpOnElementReady: () => (/* binding */ lpOnElementReady),
/* harmony export */   lpSetLoadingEl: () => (/* binding */ lpSetLoadingEl),
/* harmony export */   lpShowHideEl: () => (/* binding */ lpShowHideEl),
/* harmony export */   mergeDataWithDatForm: () => (/* binding */ mergeDataWithDatForm),
/* harmony export */   resetForm: () => (/* binding */ resetForm),
/* harmony export */   toggleCollapse: () => (/* binding */ toggleCollapse),
/* harmony export */   toggleEnable: () => (/* binding */ toggleEnable)
/* harmony export */ });
/**
 * Utils functions
 *
 * @param url
 * @param data
 * @param functions
 * @since 4.2.5.1
 * @version 1.0.8
 */
const lpClassName = {
  hidden: 'lp-hidden',
  loading: 'loading',
  elCollapse: 'lp-collapse',
  elSectionToggle: '.lp-section-toggle',
  elTriggerToggle: '.lp-trigger-toggle',
  elBtnFullScreen: '.lp-btn-full-screen-view',
  elFullScreen: 'lp-full-screen-view',
  elBtnFullScreenClose: 'lp-full-screen-view__close'
};
const lpFetchAPI = (url, data = {}, functions = {}) => {
  if ('function' === typeof functions.before) {
    functions.before();
  }
  fetch(url, {
    method: 'GET',
    ...data
  }).then(response => 'function' === typeof functions.checkResponse ? functions.checkResponse(response) : response).then(response => response.json()).then(response => {
    if ('function' === typeof functions.success) {
      functions.success(response);
    }
  }).catch(err => {
    if ('function' === typeof functions.error) {
      functions.error(err);
    }
  }).finally(() => {
    if ('function' === typeof functions.completed) {
      functions.completed();
    }
  });
};

/**
 * Get current URL without params.
 *
 * @since 4.2.5.1
 */
const lpGetCurrentURLNoParam = () => {
  let currentUrl = window.location.href;
  const hasParams = currentUrl.includes('?');
  if (hasParams) {
    currentUrl = currentUrl.split('?')[0];
  }
  return currentUrl;
};
const lpAddQueryArgs = (endpoint, args) => {
  const url = new URL(endpoint);
  Object.keys(args).forEach(arg => {
    url.searchParams.set(arg, args[arg]);
  });
  return url;
};

/**
 * Listen element viewed.
 *
 * @param el
 * @param callback
 * @since 4.2.5.8
 */
const listenElementViewed = (el, callback) => {
  const observerSeeItem = new IntersectionObserver(function (entries) {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        callback(entry);
      }
    }
  });
  observerSeeItem.observe(el);
};

/**
 * Listen element created.
 *
 * @param callback
 * @since 4.2.5.8
 */
const listenElementCreated = callback => {
  const observerCreateItem = new MutationObserver(function (mutations) {
    mutations.forEach(function (mutation) {
      if (mutation.addedNodes) {
        mutation.addedNodes.forEach(function (node) {
          if (node.nodeType === 1) {
            callback(node);
          }
        });
      }
    });
  });
  observerCreateItem.observe(document, {
    childList: true,
    subtree: true
  });
  // End.
};

/**
 * Listen element ready.
 *
 * @param selector
 * @param callback
 * @since 4.2.7.1
 */
const lpOnElementReady = (selector, callback) => {
  const element = document.querySelector(selector);
  if (element) {
    callback(element);
    return;
  }
  const observer = new MutationObserver((mutations, obs) => {
    const element = document.querySelector(selector);
    if (element) {
      obs.disconnect();
      callback(element);
    }
  });
  observer.observe(document.documentElement, {
    childList: true,
    subtree: true
  });
};

// Parse JSON from string with content include LP_AJAX_START.
const lpAjaxParseJsonOld = data => {
  if (typeof data !== 'string') {
    return data;
  }
  const m = String.raw({
    raw: data
  }).match(/<-- LP_AJAX_START -->(.*)<-- LP_AJAX_END -->/s);
  try {
    if (m) {
      data = JSON.parse(m[1].replace(/(?:\r\n|\r|\n)/g, ''));
    } else {
      data = JSON.parse(data);
    }
  } catch (e) {
    data = {};
  }
  return data;
};

// status 0: hide, 1: show
const lpShowHideEl = (el, status = 0) => {
  if (!el) {
    return;
  }
  if (!status) {
    el.classList.add(lpClassName.hidden);
  } else {
    el.classList.remove(lpClassName.hidden);
  }
};

// status 0: hide, 1: show
const lpSetLoadingEl = (el, status) => {
  if (!el) {
    return;
  }
  if (!status) {
    el.classList.remove(lpClassName.loading);
  } else {
    el.classList.add(lpClassName.loading);
  }
};

// Toggle collapse section
const toggleCollapse = (e, target, elTriggerClassName = '', elsExclude = [], callback) => {
  if (!elTriggerClassName) {
    elTriggerClassName = lpClassName.elTriggerToggle;
  }

  // Exclude elements, which should not trigger the collapse toggle
  if (elsExclude && elsExclude.length > 0) {
    for (const elExclude of elsExclude) {
      if (target.closest(elExclude)) {
        return;
      }
    }
  }
  const elTrigger = target.closest(elTriggerClassName);
  if (!elTrigger) {
    return;
  }

  //console.log( 'elTrigger', elTrigger );

  const elSectionToggle = elTrigger.closest(`${lpClassName.elSectionToggle}`);
  if (!elSectionToggle) {
    return;
  }
  elSectionToggle.classList.toggle(`${lpClassName.elCollapse}`);
  if ('function' === typeof callback) {
    callback(elSectionToggle);
  }
};

// Get data of form
const getDataOfForm = form => {
  const dataSend = {};
  const formData = new FormData(form);
  for (const pair of formData.entries()) {
    const key = pair[0];
    const value = formData.getAll(key);
    if (!dataSend.hasOwnProperty(key)) {
      // Convert value array to string.
      dataSend[key] = value.join(',');
    }
  }
  return dataSend;
};

// Get field keys of form
const getFieldKeysOfForm = form => {
  const keys = [];
  const elements = form.elements;
  for (let i = 0; i < elements.length; i++) {
    const name = elements[i].name;
    if (name && !keys.includes(name)) {
      keys.push(name);
    }
  }
  return keys;
};

// Merge data handle with data form.
const mergeDataWithDatForm = (elForm, dataHandle) => {
  const dataForm = getDataOfForm(elForm);
  const keys = getFieldKeysOfForm(elForm);
  keys.forEach(key => {
    if (!dataForm.hasOwnProperty(key)) {
      delete dataHandle[key];
    } else if (dataForm[key] === '') {
      delete dataForm[key];
      delete dataHandle[key];
    }
  });
  dataHandle = {
    ...dataHandle,
    ...dataForm
  };
  return dataHandle;
};

/**
 * Reset all fields of form to empty, select to first option.
 * Not use form.reset(), because it restores values rendered by server (e.g. from URL params).
 *
 * @param elForm
 */
const resetForm = elForm => {
  if (!elForm) {
    return;
  }
  Array.from(elForm.elements).forEach(elField => {
    const tagName = elField.tagName;
    const type = elField.type;
    if (tagName === 'SELECT') {
      elField.selectedIndex = 0;
    } else if (type === 'checkbox' || type === 'radio') {
      elField.checked = false;
    } else if ((tagName === 'INPUT' || tagName === 'TEXTAREA') && !['hidden', 'button', 'submit', 'reset'].includes(type)) {
      elField.value = '';
    }
  });
};

/**
 * Event trigger
 * For each list of event handlers, listen event on document.
 *
 * eventName: 'click', 'change', ...
 * eventHandlers = [ { selector: '.lp-button', callBack: function(){}, class: object } ]
 *
 * @param eventName
 * @param eventHandlers
 * @param capture Use capture phase (default: false/bubble). Set true when
 * the event may be stopped by a container calling stopPropagation() before
 * it bubbles up to document (e.g. Headless UI DialogPanel on click).
 */
const eventHandlers = (eventName, eventHandlers, capture = false) => {
  document.addEventListener(eventName, e => {
    const target = e.target;
    let args = {
      e,
      target
    };
    eventHandlers.forEach(eventHandler => {
      args = {
        ...args,
        ...eventHandler
      };

      //console.log( args );

      // Check condition before call back
      if (eventHandler.conditionBeforeCallBack) {
        if (eventHandler.conditionBeforeCallBack(args) !== true) {
          return;
        }
      }

      // Special check for keydown event with checkIsEventEnter = true
      if (eventName === 'keydown' && eventHandler.checkIsEventEnter) {
        if (e.key !== 'Enter') {
          return;
        }
      }
      if (target.closest(eventHandler.selector)) {
        if (eventHandler.class) {
          // Call method of class, function callBack will understand exactly {this} is class object.
          eventHandler.class[eventHandler.callBack](args);
        } else {
          // For send args is objected, {this} is eventHandler object, not class object.
          eventHandler.callBack(args);
        }
      }
    });
  }, capture);
};

/**
 * Debounce - delays function execution until after `wait` ms of inactivity.
 *
 * Each call resets the timer. Only the last call in a burst executes.
 *
 * USE CASES:
 * - Search inputs, form validation, window resize
 * - Multiple elements need independent timers
 * - When you need to call with different arguments
 *
 * EXAMPLES:
 * const debouncedSearch = debounce( (query) => fetchResults(query), 300 );
 * searchInput.addEventListener('input', (e) => debouncedSearch(e.target.value));
 *
 * const debouncedResize = debounce( recalculateLayout, 250 );
 * window.addEventListener('resize', debouncedResize);
 *
 * ⚠️ Create ONCE outside event handlers, not inside.
 *
 * @param {Function} func - Function to debounce (can be anonymous)
 * @param {number}   wait - Milliseconds to wait (default: 500)
 * @return {Function} Debounced wrapper function
 * @since 4.3.7
 * @version 1.0.0
 */
const debounce = (func, wait = 500) => {
  let timer;
  return args => {
    clearTimeout(timer);
    timer = setTimeout(() => func(args), wait);
  };
};

/**
 * Initialize lp-toggle-enable components.
 *
 * Finds all `.lp-toggle-enable` elements and wires up toggle behavior.
 * Reads initial state from `data-enabled` attribute ("true"/"false").
 * Calls `data-on-toggle` callback (if provided via options) on state change.
 *
 * HTML structure:
 * <label class="lp-toggle-enable" data-enabled="true">
 *   <input type="checkbox" class="lp-toggle-enable__input" />
 *   <span class="lp-toggle-enable__track"></span>
 * </label>
 *
 * @param {string}   selector CSS selector for toggle elements (default: '.lp-toggle-enable')
 * @param {Function} onToggle Optional callback( el, isEnabled ) called on state change
 * @since 4.4.5
 * @version 1.0.0
 */
window.lpToggleEnableInit = 0;
const toggleEnable = (onToggle = null) => {
  if (window.lpToggleEnableInit) {
    return;
  }
  window.lpToggleEnableInit = 1;
  const selector = '.lp-toggle-enable';
  const updateUI = (toggle, isEnabled) => {
    toggle.classList.toggle('is-enabled', isEnabled);
    const input = toggle.querySelector('.lp-toggle-enable__input');
    if (input) {
      input.checked = isEnabled;
      input.value = isEnabled ? '1' : '0';
    }
  };

  // Delegate click handling via eventHandlers.
  eventHandlers('click', [{
    selector,
    callBack: args => {
      const {
        e,
        target
      } = args;
      const toggle = target.closest(selector);
      if (!toggle || toggle.classList.contains('is-disabled')) {
        return;
      }

      // Keyboard: the click is on the input itself, cancelling it would restore its old checked state.
      if (!target.matches('.lp-toggle-enable__input')) {
        e.preventDefault();
      }
      const isEnabled = !toggle.classList.contains('is-enabled');
      updateUI(toggle, isEnabled);
      if ('function' === typeof onToggle) {
        onToggle(toggle, isEnabled);
      }
    }
  }]);
};

/**
 * Initialize custom fullscreen view buttons.
 *
 * Delegates clicks on `.lp-btn-full-screen-view` buttons to
 * `lpToggleFullscreenView`. Reads the `data-target` attribute to find the
 * target element. Falls back to the button's parent element when
 * `data-target` is not provided.
 *
 * @since 4.4.5
 * @version 1.0.0
 */
window.lpFullScreenViewInit = 0;
const fullScreenView = () => {
  if (window.lpFullScreenViewInit) {
    return;
  }
  window.lpFullScreenViewInit = 1;
  let lastScrollY = 0;
  const lpToggleFullscreenView = (elTarget, elBtnFullScreen = null) => {
    const isFullscreen = elTarget.classList.contains(lpClassName.elFullScreen);
    if (isFullscreen) {
      elTarget.classList.remove(lpClassName.elFullScreen);
      document.documentElement.classList.remove('lp-full-screen-active');
      window.scrollTo(0, lastScrollY);
    } else {
      lastScrollY = window.scrollY;
      elTarget.classList.add(lpClassName.elFullScreen);
      document.documentElement.classList.add('lp-full-screen-active');
    }
    if (!isFullscreen) {
      if (!elTarget.querySelector(`.${lpClassName.elBtnFullScreenClose}`)) {
        const closeButton = document.createElement('button');
        closeButton.type = 'button';
        closeButton.className = lpClassName.elBtnFullScreenClose;
        closeButton.setAttribute('aria-label', 'Close');
        closeButton.innerHTML = lpData.i18n.closeButtonFullScreen || 'Close &times;';
        closeButton.addEventListener('click', e => {
          e.preventDefault();
          lpToggleFullscreenView(elTarget);
        });
        elTarget.appendChild(closeButton);
      }
    } else {
      const closeButton = elTarget.querySelector(`.${lpClassName.elBtnFullScreenClose}`);
      if (closeButton) {
        closeButton.remove();
      }
    }
  };
  eventHandlers('click', [{
    selector: lpClassName.elBtnFullScreen,
    callBack: args => {
      const {
        e,
        target
      } = args;
      const elBtnFullScreen = target.closest(lpClassName.elBtnFullScreen);
      if (!elBtnFullScreen) {
        console.log('No full screen button found');
        return;
      }
      e.preventDefault();
      let elTarget = null;
      const targetSelector = elBtnFullScreen.dataset.targetFullscreen;
      console.log(targetSelector);
      if (targetSelector) {
        elTarget = document.querySelector(targetSelector);
      }
      if (!elTarget) {
        console.log('No target element found');
        return;
      }
      lpToggleFullscreenView(elTarget, elBtnFullScreen);
    }
  }]);
};

/**
 * Nav tabs wider than the screen: keep the active tab in the center of its menu,
 * at once on page load, sliding on click.
 *
 * @param {string} selector CSS selector of the menus, the direct parents of the tabs.
 */
const initNavTabsToCenter = selector => {
  const scrollToCenter = (el, behavior) => {
    const elNav = el?.closest(selector);
    const elTab = elNav && [...elNav.children].find(child => child.contains(el));
    if (!elTab) {
      return;
    }
    const nav = elNav.getBoundingClientRect();
    const tab = elTab.getBoundingClientRect();
    elNav.scrollBy({
      left: tab.left - nav.left - (nav.width - tab.width) / 2,
      behavior
    });
  };
  const scrollActiveTabs = () => document.querySelectorAll(selector).forEach(elNav => scrollToCenter(elNav.querySelector('.active'), 'instant'));

  // The menu has its full width only when the DOM is parsed.
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', scrollActiveTabs);
  } else {
    scrollActiveTabs();
  }

  // Capture: the page may stop the event.
  document.addEventListener('click', e => scrollToCenter(e.target, 'smooth'), true);
};

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.hasOwn(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => {
/******/ 		Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } });
/******/ 	};
/******/ 	
/************************************************************************/
let __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
/*!*************************************************!*\
  !*** ./assets/src/js/frontend/notifications.js ***!
  \*************************************************/
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Notifications: () => (/* binding */ Notifications)
/* harmony export */ });
/* harmony import */ var lpAssetsJsPath_utils_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lpAssetsJsPath/utils.js */ "./assets/src/js/utils.js");
/**
 * In-app notifications frontend — singleton store.
 *
 * One count poller drives every bell badge on the page. Dropdown lists load
 * lazily on first open. The user's notifications table is standalone: ./user-notifications-manager.js.
 * A dropdown shows only the newest notifications; "View All" leads to the rest.
 * Item/header actions show lp-button `loading` until the server answers.
 *
 * Uses window.lpAJAXG.fetchAJAX (provided by the 'lp-load-ajax' dependency) so the
 * X-LP-Nonce-Invalid refresh/retry flow applies to cached pages automatically.
 */

const CLASS_ITEM = 'lp-notification-item';
const CLASS_ITEM_UNREAD = 'lp-notification-item--unread';
const CLASS_ITEM_MARK_READ = 'lp-notification-item__mark-read';
const BADGE_CAP = 99;
const POLL_INTERVAL = 60000;
const POLL_MAX_BACKOFF = POLL_INTERVAL * 5;
const REFRESH_MIN_GAP = 2000; // focus + visibilitychange fire together on tab return
const LINK_READ_TIMEOUT = 1500; // max wait for mark-read before following an item link
const OS_NOTIFICATION_TAG = 'lp-notifications'; // one OS notification at a time, across tabs

const ACTION_COUNT = 'notification_count';
const ACTION_MARK_READ = 'notification_mark_read';
const ACTION_MARK_UNREAD = 'notification_mark_unread';
const ACTION_MARK_ALL = 'notification_mark_all_read';
const toInt = value => Math.max(0, parseInt(value, 10) || 0);
const isUnread = item => item.classList.contains(CLASS_ITEM_UNREAD);

// Both read/unread buttons stay in the DOM; CSS shows the one matching --unread.
const applyRead = (item, read = true) => item.classList.toggle(CLASS_ITEM_UNREAD, !read);

/**
 * Every rendered copy of a notification (dropdown + profile + second bell).
 *
 * @param {number} recipientId
 * @return {Element[]} items
 */
const itemsFor = recipientId => [...document.querySelectorAll(`.${CLASS_ITEM}[data-recipient-id="${recipientId}"]`)];

/**
 * Element that holds the list HTML: TemplateAJAX's .lp-target, or the list itself.
 *
 * @param {Element} listEl
 * @return {Element} target
 */
const listTarget = listEl => listEl.querySelector('.lp-target') || listEl;
class Notifications {
  static selectors = {
    elDocument: 'html',
    elInstance: '[data-notification-instance]',
    elWrap: '.lp-notifications',
    elBell: '.lp-notifications__bell',
    elBadge: '[data-notification-instance] .lp-notifications__badge',
    elDropdown: '.lp-notifications__dropdown',
    elList: '.lp-notifications__list',
    elLoading: '.lp-notifications__loading',
    elError: '.lp-notifications__error',
    elMarkAll: '.lp-notifications__mark-all',
    elRefresh: '.lp-notifications__refresh',
    elTab: '.lp-notifications__tab',
    elTabCount: '.lp-notifications__tab-count',
    elItem: `.${CLASS_ITEM}`,
    elItemUnread: `.${CLASS_ITEM_UNREAD}`,
    elItemLink: `a.${CLASS_ITEM}__main`,
    elItemMarkRead: `.${CLASS_ITEM_MARK_READ}`,
    elItemReadToggle: `.${CLASS_ITEM_MARK_READ}, .${CLASS_ITEM}__mark-unread`,
    elControlNoLink: '[data-notification-instance] a[href="#"]',
    elControlRole: '[data-notification-instance] a[role="button"], [data-notification-instance] a[role="tab"]'
  };
  constructor() {
    /**
     * Per-instance state, keyed by the [data-notification-instance] element.
     *
     * @type {Map<Element, Object>}
     */
    this.instances = new Map();
    this.unreadCount = null;
    this.totalCount = null; // all notifications, for the "All" tab
    this.pollTimer = null;
    this.pollDelay = POLL_INTERVAL;
    this.pollSeq = 0;
    this.lastRefreshAt = 0;
    // Bumped by every mutation: a poll sent before it carries a pre-mutation count.
    this.mutationSeq = 0;
    this.permissionAsked = false;
  }
  init() {
    const {
      elInstance
    } = Notifications.selectors;
    if (this.instances.size || !document.querySelector(elInstance)) {
      return; // Singleton, or nothing to drive.
    }
    document.querySelectorAll(elInstance).forEach(el => this.registerInstance(el));
    this.initDomObserver();
    this.events();
    this.refreshCount();
  }
  events() {
    const {
      selectors
    } = Notifications;
    lpAssetsJsPath_utils_js__WEBPACK_IMPORTED_MODULE_0__.eventHandlers('click', [{
      selector: selectors.elItemLink,
      callBack: this.onItemLinkClick.bind(this)
    }, {
      selector: selectors.elControlNoLink,
      callBack: this.preventControlLink.bind(this)
    }, {
      selector: selectors.elBell,
      callBack: this.toggleDropdown.bind(this)
    }, {
      selector: selectors.elItemReadToggle,
      callBack: this.clickReadToggle.bind(this)
    }, {
      selector: selectors.elMarkAll,
      callBack: this.clickMarkAll.bind(this)
    }, {
      selector: selectors.elTab,
      callBack: this.clickTab.bind(this)
    }, {
      selector: selectors.elRefresh,
      callBack: this.clickRefresh.bind(this)
    }, {
      selector: selectors.elDocument,
      callBack: this.closeOnOutsideClick.bind(this)
    }]);
    // Middle click opens a new tab without a click event.
    lpAssetsJsPath_utils_js__WEBPACK_IMPORTED_MODULE_0__.eventHandlers('auxclick', [{
      selector: selectors.elItemLink,
      callBack: this.onItemAuxClick.bind(this)
    }]);
    // Not delegated: Escape may target document itself (no closest()).
    document.addEventListener('keydown', e => this.onKeydown(e));
    document.addEventListener('visibilitychange', () => {
      if ('visible' === document.visibilityState) {
        this.refreshOnReturn();
      }
    });
    window.addEventListener('focus', () => this.refreshOnReturn());
  }

  // ---------------------------------------------------------------------
  // Events
  // ---------------------------------------------------------------------

  // Controls are <a href="#"> (so themes do not restyle them as buttons): never follow them.
  preventControlLink(args) {
    args.e.preventDefault();
  }
  toggleDropdown(args) {
    this.askOSPermission();
    const el = args.target.closest(Notifications.selectors.elWrap);
    if (el) {
      this.setOpen(el, !this.isOpen(el));
    }
  }
  clickReadToggle(args) {
    const btn = args.target.closest(Notifications.selectors.elItemReadToggle);
    const item = btn.closest(Notifications.selectors.elItem);
    if (item) {
      this.setReadState(item, btn.classList.contains(CLASS_ITEM_MARK_READ), btn);
    }
  }
  clickMarkAll(args) {
    this.markAllRead(args.target.closest(Notifications.selectors.elMarkAll));
  }
  clickTab(args) {
    const tab = args.target.closest(Notifications.selectors.elTab);
    const el = tab.closest(Notifications.selectors.elInstance);
    if (el) {
      this.setFilter(el, tab.dataset.filter);
    }
  }
  clickRefresh(args) {
    const el = args.target.closest(Notifications.selectors.elInstance);
    if (el) {
      this.refreshList(el);
    }
  }
  closeOnOutsideClick(args) {
    if (!args.target.closest(Notifications.selectors.elWrap)) {
      this.closeAll();
    }
  }
  onItemAuxClick(args) {
    if (1 === args.e.button) {
      this.onItemLinkClick(args);
    }
  }

  /**
   * Clicking an unread item link marks it read. Same-tab: wait for the request
   * (fetchAJAX has no keepalive, navigation would abort it), at most LINK_READ_TIMEOUT.
   * New tab (modifier / middle click / target=_blank): fire and let the browser go.
   *
   * @param {Object} args
   */
  onItemLinkClick(args) {
    const {
      e
    } = args;
    const {
      selectors
    } = Notifications;
    const link = args.target.closest(selectors.elItemLink);
    const item = link.closest(selectors.elItem);
    if (!item || !isUnread(item) || item.hasAttribute('data-pending')) {
      return;
    }
    const btn = item.querySelector(selectors.elItemMarkRead);
    const newTab = e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || 0 !== e.button || '_blank' === link.target;
    if (newTab) {
      this.setReadState(item, true, btn);
      return;
    }
    e.preventDefault();
    let followed = false;
    const follow = () => {
      if (!followed) {
        followed = true;
        this.navigate(link.href);
      }
    };
    setTimeout(follow, LINK_READ_TIMEOUT);
    this.setReadState(item, true, btn, follow);
  }

  /**
   * Escape closes the open dropdown and returns focus to its bell. Space activates
   * <a role="button|tab"> controls like a button (Enter already clicks a link).
   *
   * @param {KeyboardEvent} e
   */
  onKeydown(e) {
    if (' ' === e.key) {
      const control = e.target.closest?.(Notifications.selectors.elControlRole);
      if (control) {
        e.preventDefault();
        control.click();
      }
    } else if ('Escape' === e.key) {
      this.closeAll(true);
    }
  }

  // Overridable in tests.
  navigate(url) {
    window.location.assign(url);
  }

  // ---------------------------------------------------------------------
  // Instances
  // ---------------------------------------------------------------------

  registerInstance(el) {
    if (this.instances.has(el)) {
      return;
    }
    const {
      selectors
    } = Notifications;
    this.instances.set(el, {
      filter: 'all',
      // 'all' | 'unread' (tabs)
      loaded: false,
      stale: false,
      loading: false,
      listEl: el.querySelector(selectors.elList),
      loadingEl: el.querySelector(selectors.elLoading),
      errorEl: el.querySelector(selectors.elError)
    });
    this.syncBadges(); // A late-registered bell must show the current count.
  }
  isOpen(el) {
    const dropdown = el.querySelector(Notifications.selectors.elDropdown);
    return !!dropdown && !dropdown.hidden;
  }
  setOpen(el, open) {
    const bell = el.querySelector(Notifications.selectors.elBell);
    const dropdown = el.querySelector(Notifications.selectors.elDropdown);
    if (!bell || !dropdown) {
      return;
    }
    dropdown.hidden = !open;
    bell.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) {
      this.ensureList(el);
    }
  }

  /**
   * Close every open dropdown.
   *
   * @param {boolean} focusBell return focus to the bell (keyboard close)
   */
  closeAll(focusBell = false) {
    this.instances.forEach((state, el) => {
      if (this.isOpen(el)) {
        this.setOpen(el, false);
        if (focusBell) {
          el.querySelector(Notifications.selectors.elBell)?.focus();
        }
      }
    });
  }

  // Widgets/blocks rendered after init register themselves.
  initDomObserver() {
    const {
      elInstance
    } = Notifications.selectors;
    lpAssetsJsPath_utils_js__WEBPACK_IMPORTED_MODULE_0__.listenElementCreated(node => {
      if (node.matches(elInstance)) {
        this.registerInstance(node);
      }
      node.querySelectorAll(elInstance).forEach(el => this.registerInstance(el));
    });
  }

  // ---------------------------------------------------------------------
  // List
  // ---------------------------------------------------------------------

  /**
   * Load a list that is not loaded yet or is stale.
   *
   * @param {Element} el
   */
  ensureList(el) {
    const state = this.instances.get(el);
    if (!state || state.loading || state.loaded && !state.stale) {
      return;
    }
    if (state.stale) {
      listTarget(state.listEl).innerHTML = '';
    }
    Object.assign(state, {
      loaded: false,
      stale: false
    });
    this.fetchList(el);
  }
  fetchList(el) {
    const state = this.instances.get(el);
    // TemplateAJAX .lp-target holds the request data (args + callback).
    const elTarget = state.listEl?.querySelector('.lp-target[data-send]');
    if (!elTarget) {
      return;
    }
    state.loading = true;
    lpAssetsJsPath_utils_js__WEBPACK_IMPORTED_MODULE_0__.lpShowHideEl(state.loadingEl, 1);
    const dataSend = window.lpAJAXG.getDataSetCurrent(elTarget);
    const args = {
      ...dataSend.args
    };
    if ('unread' === state.filter) {
      args.filter = 'unread';
    }
    window.lpAJAXG.fetchAJAX({
      ...dataSend,
      args
    }, {
      success: response => {
        var _data$content;
        const {
          status,
          data
        } = response;
        if ('success' !== status) {
          this.showError(el, response.message);
          return;
        }

        // The items <ul> or the server's empty message.
        listTarget(state.listEl).innerHTML = (_data$content = data.content) !== null && _data$content !== void 0 ? _data$content : '';
        state.loaded = true;
        lpAssetsJsPath_utils_js__WEBPACK_IMPORTED_MODULE_0__.lpShowHideEl(state.errorEl, 0);
      },
      error: () => this.showError(el),
      completed: () => {
        el.querySelectorAll(Notifications.selectors.elRefresh).forEach(btn => lpAssetsJsPath_utils_js__WEBPACK_IMPORTED_MODULE_0__.lpSetLoadingEl(btn, 0));
        state.loading = false;
        lpAssetsJsPath_utils_js__WEBPACK_IMPORTED_MODULE_0__.lpShowHideEl(state.loadingEl, 0);
        // Tab switched while this list loaded: ensureList skipped it, reload now.
        if (state.stale && this.isOpen(el)) {
          this.ensureList(el);
        }
      }
    });
  }

  /**
   * Show the instance error box, with the server message when there is one.
   *
   * @param {Element|null} node    instance or any element inside it
   * @param {string}       message
   */
  showError(node, message = '') {
    const errorEl = this.instances.get(node?.closest(Notifications.selectors.elInstance))?.errorEl;
    if (!errorEl) {
      return;
    }
    if (message) {
      errorEl.textContent = message;
    }
    lpAssetsJsPath_utils_js__WEBPACK_IMPORTED_MODULE_0__.lpShowHideEl(errorEl, 1);
  }

  /**
   * Tab click: switch the list filter and reload it.
   *
   * @param {Element} el
   * @param {string}  filter 'all' | 'unread'
   */
  setFilter(el, filter) {
    const state = this.instances.get(el);
    if (!state || state.filter === filter) {
      return;
    }
    el.querySelectorAll(Notifications.selectors.elTab).forEach(tab => {
      const active = tab.dataset.filter === filter;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    Object.assign(state, {
      filter,
      stale: true
    });
    this.ensureList(el);
  }

  /**
   * Refresh button: refetch the list and resync the badge.
   *
   * @param {Element} el
   */
  refreshList(el) {
    const state = this.instances.get(el);
    if (!state || state.loading) {
      return;
    }
    state.stale = true;
    el.querySelectorAll(Notifications.selectors.elRefresh).forEach(btn => lpAssetsJsPath_utils_js__WEBPACK_IMPORTED_MODULE_0__.lpSetLoadingEl(btn, 1));
    this.ensureList(el);
    this.refreshCount(false);
  }

  /**
   * Mark loaded lists stale and reload the visible ones.
   *
   * @param {boolean} onlyEmpty only lists that lost their last item (the server sends the empty message)
   */
  invalidateLists(onlyEmpty = false) {
    this.instances.forEach((state, el) => {
      if (!state.loaded || onlyEmpty && state.listEl.querySelector(Notifications.selectors.elItem)) {
        return;
      }
      state.stale = true;
      // Dropdowns only refetch when open.
      if (this.isOpen(el)) {
        this.ensureList(el);
      }
    });
  }

  // ---------------------------------------------------------------------
  // Item actions
  // ---------------------------------------------------------------------

  /**
   * Send one mutation. The button shows `loading` until the server answers; the DOM
   * changes only on success, so nothing to restore on failure.
   *
   * @param {Object}        params    AJAX params
   * @param {Element|null}  btn       clicked button
   * @param {Function}      onSuccess called on success, before counts sync
   * @param {Function|null} onDone    called when the request finishes (success or failure)
   * @param {Element|null}  errorNode element inside the instance that shows a failure message
   */
  mutate(params, btn, onSuccess, onDone = null, errorNode = btn) {
    this.mutationSeq++;
    lpAssetsJsPath_utils_js__WEBPACK_IMPORTED_MODULE_0__.lpSetLoadingEl(btn, 1);
    window.lpAJAXG.fetchAJAX(params, {
      success: response => {
        if ('success' === response.status && response.data) {
          onSuccess();
          this.setCounts(response.data);
        } else {
          this.showError(errorNode, response.message);
        }
      },
      completed: () => {
        lpAssetsJsPath_utils_js__WEBPACK_IMPORTED_MODULE_0__.lpSetLoadingEl(btn, 0);
        onDone?.();
      }
    });
  }

  /**
   * Mark one notification read / unread; every rendered copy is locked until the request finishes.
   *
   * @param {Element}       item
   * @param {boolean}       read   true: mark read, false: mark unread
   * @param {Element|null}  btn    clicked button, shows loading
   * @param {Function|null} onDone called when the request finishes (success or failure)
   */
  setReadState(item, read, btn = null, onDone = null) {
    const recipientId = toInt(item.dataset.recipientId);
    if (!recipientId || item.hasAttribute('data-pending') || isUnread(item) !== read) {
      return;
    }
    const setPending = pending => itemsFor(recipientId).forEach(el => el.toggleAttribute('data-pending', pending));
    setPending(true);
    this.mutate({
      action: read ? ACTION_MARK_READ : ACTION_MARK_UNREAD,
      id: recipientId
    }, btn, () => itemsFor(recipientId).forEach(el => applyRead(el, read)), () => {
      setPending(false);
      onDone?.();
    }, item);
  }

  /**
   * Mark every notification read once the server confirms.
   *
   * @param {Element|null} btn clicked mark-all button, shows loading
   */
  markAllRead(btn = null) {
    if (!this.unreadCount || btn?.classList.contains(lpAssetsJsPath_utils_js__WEBPACK_IMPORTED_MODULE_0__.lpClassName.loading)) {
      return;
    }
    this.mutate({
      action: ACTION_MARK_ALL,
      args: {}
    }, btn, () => document.querySelectorAll(Notifications.selectors.elItemUnread).forEach(el => applyRead(el)));
  }

  // ---------------------------------------------------------------------
  // Count & polling
  // ---------------------------------------------------------------------

  /** Sync badges, mark-all buttons and tab counts with the latest counts. */
  syncBadges() {
    if (null === this.unreadCount) {
      return;
    }
    const {
      selectors
    } = Notifications;
    const noUnread = this.unreadCount <= 0;
    document.querySelectorAll(selectors.elBadge).forEach(badge => {
      badge.hidden = noUnread;
      badge.textContent = this.unreadCount > BADGE_CAP ? `${BADGE_CAP}+` : String(this.unreadCount);
    });
    document.querySelectorAll(selectors.elMarkAll).forEach(btn => {
      btn.setAttribute('aria-disabled', noUnread ? 'true' : 'false');
    });
    document.querySelectorAll(selectors.elTabCount).forEach(el => {
      const count = 'unread' === el.dataset.count ? this.unreadCount : this.totalCount;
      el.textContent = null === count ? '' : `(${count})`;
    });
  }

  /**
   * Apply server counts: `count` = unread, `total` (when sent) = all notifications.
   * Mutation responses and polls both write here so late responses reconcile
   * instead of stacking optimistic deltas.
   *
   * @param {Object} data response data
   */
  setCounts(data) {
    if (undefined !== data?.total) {
      this.totalCount = toInt(data.total);
    }
    this.unreadCount = toInt(data?.count);
    this.syncBadges();
  }

  /**
   * Fetch the counts; a higher unread count invalidates loaded lists.
   *
   * @param {boolean} invalidate false when the caller just refetched the lists itself
   */
  refreshCount(invalidate = true) {
    this.lastRefreshAt = Date.now();
    const requestId = ++this.pollSeq;
    const mutationAtStart = this.mutationSeq;
    window.lpAJAXG.fetchAJAX({
      action: ACTION_COUNT,
      args: {
        'id_url': 'notification-count'
      }
    }, {
      success: ({
        status,
        data
      }) => {
        if (requestId !== this.pollSeq) {
          return; // Stale poll — a newer request already ran.
        }
        if ('success' !== status || undefined === data?.count) {
          this.schedulePoll(true);
          return;
        }

        // Skip if a mutation ran meanwhile: its response holds the fresher count, and
        // this older one would look like a new arrival and reload the lists.
        if (mutationAtStart === this.mutationSeq) {
          const previous = this.unreadCount;
          this.setCounts(data);
          if (null !== previous && this.unreadCount > previous) {
            this.showOSNotification(data.message);
            if (invalidate) {
              this.invalidateLists();
            }
          }
        }
        this.schedulePoll(false);
      },
      error: () => this.schedulePoll(true)
    });
  }

  // ---------------------------------------------------------------------
  // OS notification (Notification API)
  // ---------------------------------------------------------------------

  /** Ask once per page, inside the bell click gesture (browsers block prompts without one). */
  askOSPermission() {
    if (this.permissionAsked || 'undefined' === typeof Notification || 'default' !== Notification.permission) {
      return;
    }
    this.permissionAsked = true;
    // Old Safari: callback form, returns undefined.
    Notification.requestPermission()?.catch(() => {});
  }
  canShowOSNotification() {
    return 'undefined' !== typeof Notification && 'granted' === Notification.permission;
  }

  /**
   * Skipped while the user is on the page: the badge already shows the new count.
   *
   * @param {string} message server text, pluralized for the new unread count
   */
  showOSNotification(message) {
    if (!message || document.hasFocus() || !this.canShowOSNotification()) {
      return;
    }
    try {
      const notice = new Notification(message, {
        tag: OS_NOTIFICATION_TAG
      });
      notice.onclick = () => {
        window.focus();
        notice.close();
      };
    } catch (e) {
      // Android Chrome: the constructor throws (needs a service worker); the badge still shows.
    }
  }

  /** Refresh on tab/window return, skipping a duplicate request fired within REFRESH_MIN_GAP. */
  refreshOnReturn() {
    if (Date.now() - this.lastRefreshAt >= REFRESH_MIN_GAP) {
      this.refreshCount();
    }
  }

  /**
   * Schedule the next poll: back off exponentially after failures. A hidden tab polls only
   * when it can show an OS notification.
   *
   * @param {boolean} failed
   */
  schedulePoll(failed) {
    clearTimeout(this.pollTimer);
    this.pollDelay = failed ? Math.min(this.pollDelay * 2, POLL_MAX_BACKOFF) : POLL_INTERVAL;
    this.pollTimer = setTimeout(() => {
      if ('visible' === document.visibilityState || this.canShowOSNotification()) {
        this.refreshCount();
      } else {
        this.schedulePoll(false);
      }
    }, this.pollDelay);
  }
}
const lpNotifications = new Notifications();
// Loaded async: lp-load-ajax (window.lpAJAXG) may not have run yet, nor the page been parsed. `load` fires
// after every async script has run.
if (window.lpAJAXG && 'loading' !== document.readyState) {
  lpNotifications.init();
} else {
  window.addEventListener('load', () => lpNotifications.init(), {
    once: true
  });
}
window.lpNotifications = lpNotifications; // for user-notifications-manager.js
})();

/******/ })()
;
//# sourceMappingURL=notifications.js.map