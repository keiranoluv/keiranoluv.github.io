FROM mcr.microsoft.com/devcontainers/base:ubuntu-24.04
ARG HUGO_VERSION=0.171.0
ARG TARGETARCH

RUN curl -fsSL "https://github.com/gohugoio/hugo/releases/download/v${HUGO_VERSION}/hugo_${HUGO_VERSION}_linux-${TARGETARCH}.tar.gz" \
    | tar -xz -C /usr/local/bin hugo

EXPOSE 1313
