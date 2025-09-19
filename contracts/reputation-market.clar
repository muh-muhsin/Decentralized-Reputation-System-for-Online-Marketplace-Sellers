;; Minimal, compilable placeholder contract for development

(define-constant VERSION u1)

(define-read-only (get-version)
  VERSION
)

(define-public (ping)
  (ok true)
)
