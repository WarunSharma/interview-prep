# Day 2: Networking, HTTP, DNS and Nginx

## Goal

Understand how a browser, a reverse proxy, and an application server communicate.

## Lab files

- `nginx.conf` serves the local static page and forwards `/api/` requests to the
  Day 1 Node server on `127.0.0.1:3000`.
- `html/index.html` is the static page served by Nginx.

This lab listens on port `8080`, so it does not require elevated privileges to bind
to port 80.

## 1. Learn the network vocabulary

Before running commands, make sure you can describe these in your own words:

- An IP address identifies a network interface; IPv4 and IPv6 are address formats.
- A port identifies a service endpoint on a host.
- TCP provides a reliable, ordered byte stream; UDP sends datagrams without the same
  delivery guarantees.
- DNS resolves names such as `example.com` to IP addresses.
- HTTPS is HTTP carried over TLS, which provides encryption and authenticates the
  server using certificates.
- A firewall allows or blocks network traffic according to rules.
- NAT translates addresses, commonly between a private network and the public internet.
- A load balancer distributes requests across service instances.
- A reverse proxy receives requests on behalf of servers; a forward proxy makes
  requests on behalf of clients.

## 2. Inspect HTTP and DNS

Run these from this directory:

```bash
curl -i https://example.com
curl -v https://example.com
nslookup example.com
ping -c 4 example.com
```

In the `curl -i` output, identify the status line and response headers. With `curl -v`,
look for the connection, TLS negotiation, and request/response details. Compare the
DNS answer with the address `curl` connects to. `ping` may be blocked by a network even
when the website is reachable.

Try a few status codes without changing the lab:

```bash
curl -i https://httpbin.org/status/200
curl -i https://httpbin.org/status/404
curl -i https://httpbin.org/status/500
```

Explain the difference between client errors (4xx) and server or gateway errors (5xx).
If the external service is unavailable, continue with the local lab.

## 3. Install and inspect Nginx on macOS

If Homebrew is installed:

```bash
brew install nginx
nginx -v
```

This lab starts Nginx with its configuration and working prefix set to this directory;
it does not replace your Homebrew-managed configuration. First validate the config:

```bash
mkdir -p logs
nginx -t -p "$PWD/" -c nginx.conf
```

If validation reports an error, read it and inspect the relevant line before proceeding.

## 4. Start the application and Nginx

In a first terminal, start the Day 1 backend:

```bash
cd practice/2026/devops/day-01-linux-and-os-fundamentals
node server.js
```

In a second terminal, from the repository root, start this lab's Nginx:

```bash
cd practice/2026/devops/day-02-networking-http-dns-and-nginx
nginx -p "$PWD/" -c nginx.conf
```

In a third terminal, make requests:

```bash
curl -i http://127.0.0.1:8080/
curl -i http://127.0.0.1:8080/api/
lsof -nP -iTCP:8080 -sTCP:LISTEN
```

The first request should return the static page. The second should be proxied to Node
and return the Day 1 server's response. Notice that the browser/client talks to Nginx
on port 8080; Nginx talks to Node on port 3000.

Stop only this Nginx instance from its lab directory:

```bash
nginx -p "$PWD/" -c nginx.conf -s stop
```

Stop the Node server with Ctrl-C in its terminal.

## 5. Observe a gateway failure

Start Nginx again, but leave the Node server stopped. Request the proxied route:

```bash
curl -i http://127.0.0.1:8080/api/
```

Expect a `502 Bad Gateway`: Nginx is reachable, but its upstream application is not.
Check `logs/error.log` for the upstream connection error. Start Node again and retry.
Stop Nginx when finished.

## 6. Read the Nginx configuration

Open `nginx.conf` and explain each directive:

- `listen` selects the local port Nginx accepts connections on.
- `root` and `index` choose the static content to serve.
- `location` selects how request paths are handled.
- `proxy_pass` forwards matching requests to the upstream Node server.
- `proxy_set_header` passes request context to the upstream.

The API location uses `proxy_pass http://127.0.0.1:3000;` without a URI suffix, so
Nginx forwards the original request URI, including `/api/`.

## Check Your Understanding

Answer these without looking at your notes:

1. What happens between entering a hostname in a browser and receiving an HTTP response?
  Ans: The browser performs a DNS lookup to resolve the hostname to an IP address, then establishes a TCP connection to the server on the specified port (usually 80 for HTTP or 443 for HTTPS), sends an HTTP request, and receives an HTTP response.
2. What is the difference between TCP and UDP?
  Ans: TCP (Transmission Control Protocol) is a connection-oriented protocol that ensures reliable data transmission with error checking and retransmission, while UDP (User Datagram Protocol) is a connectionless protocol that prioritizes speed over reliability, making it suitable for applications where real-time performance is more critical than data integrity.
3. What is a reverse proxy, and how is it different from a load balancer?
  Ans: A reverse proxy acts on behalf of another server, typically for the purpose of routing requests or adding additional functionality like caching or SSL termination. A load balancer distributes incoming requests across multiple servers to improve performance and reliability.
4. What is the difference between a 502 and a 504?
  Ans: A 502 Bad Gateway error occurs when an intermediary server receives an invalid response from an upstream server. A 504 Gateway Timeout error occurs when an intermediary server does not receive a timely response from an upstream server.
5. What is CORS? Why can routing frontend and API requests through the same origin help?
  Ans: CORS (Cross-Origin Resource Sharing) is a security feature implemented by web browsers that restricts how resources can be requested from a different domain than the one serving the web page. Routing frontend and API requests through the same origin helps avoid CORS issues because they are considered to be from the same domain.
6. Which process listens on port 8080? Which one listens on port 3000?
  Ans: Nginx listens on port 8080, while the Node.js server listens on port 3000.

## Completion

- [x] I installed Nginx with Homebrew and confirmed it is available.
- [x] I can explain the network terms above and trace a request from client to backend.
- [x] I inspected HTTP headers, a TLS connection, and a DNS lookup.
- [x] I served the static page and proxied an API request through Nginx.
- [x] I stopped the backend, observed the gateway error, and checked the Nginx log.
- [x] I can answer the questions above and explain the directives in `nginx.conf`.

### Notes

Record command output, explanations, and questions here.
