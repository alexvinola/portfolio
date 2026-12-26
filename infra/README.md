# Publicación de los documentos del perfil

Amplify Gen 3 sigue publicando el portfolio. Un bucket privado de S3 sirve las copias estáticas de `llms.txt`, `index.md`, `robots.txt` y `sitemap.xml` mediante CloudFront. Las cuatro rutas originales pueden redirigir a `profile.alexvinola.com` una vez comprobado ese origen. El subdominio usa un certificado propio y la zona de Route 53 existente.

## Aprovisionar y comprobar los archivos

Crea la pila en `us-east-1` para que CloudFront pueda usar el certificado de ACM. Sin `HostedZoneId`, la pila publica una URL de prueba de CloudFront. Añade `--parameter-overrides HostedZoneId=Z…` a la misma orden para crear el certificado y los registros de `profile.alexvinola.com` en la zona pública.

```sh
aws cloudformation deploy --region us-east-1 \
  --stack-name portfolio-profile-documents \
  --template-file infra/profile-headers.yml

aws cloudformation describe-stacks --region us-east-1 \
  --stack-name portfolio-profile-documents \
  --query 'Stacks[0].Outputs' --output table
```

Asigna las salidas `BucketName` y `DistributionId` a `PROFILE_DOCUMENTS_BUCKET` y `PROFILE_DOCUMENTS_DISTRIBUTION`. Genera y publica los cuatro archivos desde el commit que está en producción.

```sh
npm run generate:profile
bash scripts/publish-profile-documents.sh
```

Con esas dos variables de repositorio y `PROFILE_DOCUMENTS_ROLE_ARN`, GitHub Actions publica los archivos con cada actualización de `master`. El rol debe aceptar GitHub OIDC para la rama `master` de `alexvinola/portfolio` y permitir `s3:PutObject` sobre los cuatro objetos y `cloudfront:CreateInvalidation` sobre esta distribución. El flujo permite también una ejecución manual desde `master`.

[Configurar GitHub OIDC con AWS](https://docs.github.com/en/actions/how-tos/secure-your-work/security-harden-deployments/oidc-in-aws)

Usa el valor de `DocumentsUrl` como `portfolio_docs_url` para comprobar los archivos. Los cuatro deben responder con `public, max-age=300, s-maxage=3600, stale-while-revalidate=86400`. Los tipos de `llms.txt` e `index.md` deben incluir `charset=utf-8` y sus cuerpos deben empezar por `23 20 41` (`# A`).

```sh
for portfolio_file in llms.txt index.md robots.txt sitemap.xml; do
  curl -fsSI "$portfolio_docs_url/$portfolio_file"
done

for portfolio_file in llms.txt index.md; do
  curl -fsS "$portfolio_docs_url/$portfolio_file" | head -c 3 | xxd
done
```

## Activar las cuatro rutas de Amplify

Cuando los cuatro archivos estén disponibles en `https://profile.alexvinola.com`, incorpora `env.production.routes` de [amplify-profile-routes.json](./amplify-profile-routes.json) al `amplify.jsonc` del proyecto y despliega esa configuración. El fragmento contiene cuatro redirecciones temporales y puede usarse como `amplify.jsonc` si la aplicación usa los ajustes de build de la consola y carece de otras reglas en el repositorio. La portada y los assets mantienen sus URLs en Amplify.

Comprueba las URLs originales con `curl -fsSIL` para ver tanto la redirección como las cabeceras del archivo final. Para volver a servir los archivos desde Amplify, retira esas cuatro reglas y vuelve a desplegar. Ambos despliegues se alimentan de las mismas fuentes del repositorio.

[Configuración de rutas en Amplify Gen 3](https://docs.aws.amazon.com/amplify/latest/userguide/yml-specification-syntax.html#configuration-routes)
