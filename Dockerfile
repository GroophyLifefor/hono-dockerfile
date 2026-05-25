FROM denoland/deno:2.8.0

WORKDIR /app

COPY main.ts .
COPY deno.json .

RUN deno cache main.ts

EXPOSE 8002

CMD ["run", "--allow-net", "--allow-env", "main.ts"]
