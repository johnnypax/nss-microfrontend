vcl 4.1;

backend default {
    .host = "backend";
    .port = "80";
}

sub vcl_backend_response {
    # Abilita ESI
    set beresp.do_esi = true;
}