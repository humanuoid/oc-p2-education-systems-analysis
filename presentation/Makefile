# Deck reveal.js : `make` sert le deck en local avec live reload.
.PHONY: all start build clean

all: start

start: node_modules
	npm start

build: node_modules
	npm run build

clean:
	rm -rf dist

node_modules: package.json package-lock.json
	npm install
