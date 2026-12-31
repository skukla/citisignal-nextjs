(async function () {
  'use strict';

  const { tagMeshSources } = await import('./demo-inspector-sdk/mesh.js');
  const { detectSource, trackQuery, trackData } = await import('./demo-inspector-sdk/tracking.js');

  var RULES = [
    { selector: 'nav[aria-label="Desktop navigation"]', source: 'commerce' },
    { selector: 'nav[aria-label="Breadcrumb"]', source: 'commerce' },

    { selector: '[data-inspector-component="ProductDetailGallery"]', source: 'catalog' },
    { selector: '[data-inspector-component="ProductDetailHeader"]', source: 'catalog' },
    { selector: '[data-inspector-component="ProductDetailPrice"]', source: 'catalog' },
    { selector: '[data-inspector-component="ProductDetailDescription"]', source: 'catalog' },
    { selector: '[data-inspector-component="ProductDetailSpecifications"]', source: 'catalog' },
    { selector: '[data-inspector-component="ProductDetailVariants"]', source: 'catalog' },
    { selector: '[data-inspector-component="ProductDetailActions"] button', source: 'commerce' },

    { selector: '[data-inspector-component="FilterSidebar"]', source: 'search' },
    { selector: '[data-inspector-component="ProductGrid"]', source: 'catalog' },
    { selector: '[data-inspector-component="ProductCard"]', source: 'catalog' },
  ];

  function tagElements() {
    for (var i = 0; i < RULES.length; i++) {
      var rule = RULES[i];
      tagMeshSources(rule.selector, rule.source);
    }
  }

  var originalFetch = window.fetch;

  window.fetch = async function (input, init) {
    var url = typeof input === 'string' ? input : (input && input.url) || '';
    var isGraphQL = url.indexOf('/api/graphql') !== -1 || url.indexOf('/graphql') !== -1;

    if (!isGraphQL || !init || init.method !== 'POST') {
      return originalFetch.apply(this, arguments);
    }

    var body;
    try {
      body = JSON.parse(init.body);
    } catch (e) {
      return originalFetch.apply(this, arguments);
    }

    var queryString = body.query || '';
    var nameMatch = queryString.match(/(?:query|mutation)\s+(\w+)/);
    var queryName = nameMatch ? nameMatch[1] : 'Anonymous';
    var startTime = performance.now();

    var response = await originalFetch.apply(this, arguments);
    var responseTime = Math.round(performance.now() - startTime);

    var clonedResponse = response.clone();
    clonedResponse
      .json()
      .then(function (json) {
        var innerData = json && json.data ? json.data : json;
        var source = detectSource(queryName, innerData);
        trackQuery({ name: queryName, source: source, responseTime: responseTime });
        trackData({ queryName: queryName, source: source, data: innerData });
      })
      .catch(function () {});

    return response;
  };

  var debounceTimer;

  function scheduleTag() {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(tagElements, 100);
  }

  var observer = new MutationObserver(scheduleTag);
  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', tagElements);
  } else {
    tagElements();
  }
})();
