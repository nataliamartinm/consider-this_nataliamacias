# Consider This · nataliamacias.com — portfolio and CV of Natalia Martín Macías (by nat)
# Minimal static image: nginx on Alpine (slim variant), running as non-root on port 8080.
FROM nginxinc/nginx-unprivileged:1.29-alpine-slim

ARG SOURCE_REVISION=""

LABEL org.opencontainers.image.title="nataliamacias.com" \
      org.opencontainers.image.description="Consider This: portfolio and CV of Natalia Martín Macías (by nat)" \
      org.opencontainers.image.source="https://github.com/nataliamartinm/consider-this_nataliamacias" \
      org.opencontainers.image.revision="${SOURCE_REVISION}"

COPY nginx/default.conf /etc/nginx/conf.d/default.conf
COPY --chown=nginx:nginx src/ /usr/share/nginx/html/

EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1:8080/healthz || exit 1
