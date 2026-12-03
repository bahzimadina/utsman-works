# med.utsman.works — landing page statik (nginx)
FROM nginx:1.27-alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf

# pratinjau-desktop.png sengaja tidak disalin (hanya tangkapan layar pratinjau)
COPY index.html kebijakan-privasi.html robots.txt sitemap.xml favicon.svg og-image.jpg /usr/share/nginx/html/

EXPOSE 80
