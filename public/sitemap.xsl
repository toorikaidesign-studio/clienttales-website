<?xml version="1.0" encoding="UTF-8"?>
<!-- Makes the sitemap readable in a browser. Search engines ignore this file. -->
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform" xmlns:s="http://www.sitemaps.org/schemas/sitemap/0.9">
<xsl:output method="html" encoding="UTF-8" indent="yes"/>
<xsl:template match="/">
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1"/>
  <meta name="robots" content="noindex"/>
  <title>Sitemap · ClientTales</title>
  <style>
    body{font-family:system-ui,-apple-system,Segoe UI,sans-serif;background:#FBF8F3;color:#141033;margin:0;padding:48px 24px}
    .w{max-width:900px;margin:0 auto}
    h1{font-size:30px;margin:0 0 6px}
    p{color:#6E6889;margin:0 0 28px}
    table{width:100%;border-collapse:collapse;background:#fff;border:1px solid #ECE6DC;border-radius:16px;overflow:hidden}
    th,td{text-align:left;padding:12px 16px;border-bottom:1px solid #ECE6DC;font-size:14.5px}
    th{background:#F6F2FF;color:#6D28D9;font-size:12px;text-transform:uppercase;letter-spacing:.06em}
    a{color:#6D28D9;text-decoration:none}a:hover{text-decoration:underline}
  </style>
</head>
<body><div class="w">
  <h1>ClientTales sitemap</h1>
  <xsl:choose>
    <xsl:when test="s:sitemapindex">
      <p>This sitemap index lists <xsl:value-of select="count(s:sitemapindex/s:sitemap)"/> sitemap file(s). It's used by search engines like Google and Bing.</p>
      <table><tr><th>Sitemap</th><th>Last updated</th></tr>
        <xsl:for-each select="s:sitemapindex/s:sitemap">
          <tr><td><a href="{s:loc}"><xsl:value-of select="s:loc"/></a></td><td><xsl:value-of select="substring(s:lastmod,1,10)"/></td></tr>
        </xsl:for-each>
      </table>
    </xsl:when>
    <xsl:otherwise>
      <p>This sitemap lists <xsl:value-of select="count(s:urlset/s:url)"/> pages. It's used by search engines like Google and Bing.</p>
      <table><tr><th>Page</th><th>Last updated</th></tr>
        <xsl:for-each select="s:urlset/s:url">
          <tr><td><a href="{s:loc}"><xsl:value-of select="s:loc"/></a></td><td><xsl:value-of select="substring(s:lastmod,1,10)"/></td></tr>
        </xsl:for-each>
      </table>
    </xsl:otherwise>
  </xsl:choose>
</div></body>
</html>
</xsl:template>
</xsl:stylesheet>
