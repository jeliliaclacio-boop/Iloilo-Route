self.addEventListener("install", function(e){
    e.waitUntil("iloroute-cache". then(function(cache){
        return cache.addAll(["index.html"]);

    })
);

});