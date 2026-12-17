FROM node:22-bookworm

WORKDIR /workspace

RUN apt-get update \
    && apt-get install -y --no-install-recommends \
        git \
        gh \
        curl \
    && rm -rf /var/lib/apt/lists/*

CMD ["sleep", "infinity"]