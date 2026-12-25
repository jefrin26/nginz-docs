
import DocsSection from "./DocsSection";
import CodeExample from "./CodeExample";
import Callout from "./Callout";

function DocsContent() {
  return (
    <main className="docs-content">

      {/* Introduction */}
      <DocsSection
        id="introduction"
        eyebrow="DOCUMENTATION / OVERVIEW"
      >
        <h1>Welcome to Nginz</h1>

        <p className="docs-lead">
          Learn how to configure, deploy and manage Nginz
          using Podman and Docker.
        </p>

        <Callout title="Getting started">
          <p>
            Follow this guide to configure your host Nginx,
            deploy the Nginz containers and access the console.
          </p>
        </Callout>
      </DocsSection>

      {/* Prerequisites */}
      <DocsSection
        id="prerequisites"
        eyebrow="BEFORE YOU BEGIN"
        title="Prerequisites"
      >
        <p>Prepare your environment before deployment.</p>

        <ul className="docs-list">
          <li>Linux server</li>
          <li>Podman installed</li>
          <li>Podman Compose available</li>
          <li>Host Nginx installed and configured</li>
        </ul>
      </DocsSection>

      {/* Nginx Configuration */}
      <DocsSection
        id="nginx"
        eyebrow="STEP 01"
        title="Configure host Nginx"
      >
        <p>
          Configure the host Nginx server to forward incoming
          HTTP requests to the Nginz Nginx container.
        </p>

        <CodeExample
          title="nginx configuration"
          language="nginx"
          code={`server {
    listen 80 default_server;
    listen [::]:80 default_server;

    server_name _;

    location / {
        proxy_pass http://127.0.0.1:8080;

        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;

        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
    }
}`}
        />
      </DocsSection>

      {/* Compose Configuration */}
      <DocsSection
        id="compose"
        eyebrow="STEP 02"
        title="Configure Compose"
      >
        <p>
          Create a <code>compose.yml</code> file and define
          the Nginx and control services.
        </p>

        <CodeExample
          title="compose.yml"
          language="yaml"
          code={`name: nginz

networks:
  nginz-net:
    name: nginz-net

volumes:
  nginz-config:
    name: nginz-config

services:
  nginx:
    image: ghcr.io/jefrin26/nginz-nginx:latest
    container_name: nginz-nginx
    restart: unless-stopped
    networks:
      - nginz-net
    userns_mode: "keep-id:uid=10001,gid=10001"
    ports:
      - "127.0.0.1:8080:8080"
    volumes:
      - nginz-config:/config
    labels:
      nginz.self: "true"

  control:
    image: ghcr.io/jefrin26/nginz-control:latest
    container_name: nginz-control
    restart: unless-stopped
    networks:
      - nginz-net
    userns_mode: "keep-id:uid=10001,gid=10001"
    depends_on:
      nginx:
        condition: service_started
    env_file:
      - .env
    environment:
      NGINZ_SOURCE: podman
      NGINZ_LISTEN: 0.0.0.0:8090
      NGINZ_STATS_URL: http://nginz-nginx:8081/stub_status
      NGINZ_PODMAN_SOCK: /run/podman/podman.sock
    ports:
      - "\${NGINZ_CONSOLE_BIND:-127.0.0.1}:\${NGINZ_CONSOLE_PORT:-8090}:8090"
    volumes:
      - nginz-config:/config
      - "\${NGINZ_PODMAN_SOCK:-/run/user/1000/podman/podman.sock}:/run/podman/podman.sock"
    labels:
      nginz.self: "true"
    healthcheck:
      test: ["CMD", "wget", "-qO-", "http://127.0.0.1:8090/api/health"]
      interval: 10s
      timeout: 3s
      retries: 3
      start_period: 10s`}
        />

        <Callout title="Note">
          <p>
            The <code>userns_mode</code> setting shown above
            is intended for Podman. Remove it when using Docker.
          </p>
        </Callout>
      </DocsSection>

      {/* Start Nginz */}
      <DocsSection
        id="start"
        eyebrow="STEP 03"
        title="Start Nginz"
      >
        <p>
          Run the following command from the directory
          containing your <code>compose.yml</code> file.
        </p>

        <CodeExample
          title="Terminal"
          language="bash"
          code="podman compose up -d"
        />

        <p className="success-text">
          Nginz containers will start in detached mode.
        </p>
      </DocsSection>

      <footer className="docs-footer">
        <span>NGINZ DOCUMENTATION</span>
        <span>Built for developers.</span>
      </footer>

    </main>
  );
}

export default DocsContent;
