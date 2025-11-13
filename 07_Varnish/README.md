```bash

docker run --rm -it -p 8081:80 -v "${PWD}/default.vcl":/etc/varnish/default.vcl --link backend:backend varnish:7


```