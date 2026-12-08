papercraft kit (vendored)

Source    xikhar/papercraft, commit 30e9aaf (the papercraft skill installed on 2026-12-08)
Licence   MIT, Copyright (c) 2026 Shikhar: LICENSE.txt here (the repo's LICENSE at that commit)
Files     lib/*.js                       = the skill's assets/lib/*.js
          templates/popup-3d/harness.js  = the skill's assets/templates/popup-3d/harness.js
          All byte-identical copies: nothing here is patched. A native tale changes the kit's behaviour only
          from outside (see docs/NATIVE_TALES.md, "What a tale adjusts in the kit").
Imports   "three" resolves through the page's import map to ../vendor/three.module.js (three r187, MIT:
          ../vendor/three-LICENSE.txt). No network at run time.
