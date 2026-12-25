# V63.46 documentation release validation
- Embedded guide JSON equals the standalone JSON, with forty unique page IDs and all referenced images present.
- The Node DOM harness verifies all 37 contents destinations, page counters, six-portrait bestiary pages, next and menu return.
- Menu pause, guide return and release-intro regression harnesses pass with V63.46 cache tokens.
- The two PDF files are 40 and 80 A5 landscape pages, rendered and inspected, with internal link destinations present.
- No concept-art captions remain in the guide or PDF pages.
- No gameplay rules or runtime save format changes.
- A live browser run was not possible in this executor because the Chromium binary is absent. Real device rendering remains to be confirmed.
