# `vue3-cesium-study`审计结果


您所审计的工程总共有 **4** 个风险漏洞。

其中：

- **严重漏洞**：共计 **0** 个
- **高危漏洞**：共计 **2** 个
- **中危漏洞**：共计 **2** 个
- **低危漏洞**：共计 **0** 个

> 说明：
> - **严重**漏洞被认为是极其严重的，应该立即修复。
> - **高危**漏洞被认为是严重的，应该尽快修复。
> - **中危**漏洞被认为是中等严重的，可以选择在时间允许时修复。
> - **低危**漏洞被认为是轻微的，可以根据自行需要进行修复。


下面是漏洞的详细信息:




## 高危漏洞 共计 **2** 个


  ### `axios`

**漏洞描述**：

- Axios Cross-Site Request Forgery Vulnerability
  - npm漏洞编号：`1097679`
  - 漏洞详细说明：https://github.com/advisories/GHSA-wf5p-g6vw-rhxx
  - 漏洞等级：中危
  - 受影响的版本：`>=0.8.1 <0.28.0`

- axios Requests Vulnerable To Possible SSRF and Credential Leakage via Absolute URL
  - npm漏洞编号：`1103617`
  - 漏洞详细说明：https://github.com/advisories/GHSA-jr5f-v2jv-69x6
  - 漏洞等级：高危
  - 受影响的版本：`<0.30.0`

- Axios is vulnerable to DoS attack through lack of data size check
  - npm漏洞编号：`1107599`
  - 漏洞详细说明：https://github.com/advisories/GHSA-4hjh-wcwx-xvwj
  - 漏洞等级：高危
  - 受影响的版本：`<1.12.0`


**依赖关系**：

```mermaid
graph TD

```


**漏洞包所在目录**：
- `node_modules/axios`



  ### `jspdf`

**漏洞描述**：

- jsPDF Bypass Regular Expression Denial of Service (ReDoS)
  - npm漏洞编号：`1103308`
  - 漏洞详细说明：https://github.com/advisories/GHSA-w532-jxjh-hjhj
  - 漏洞等级：高危
  - 受影响的版本：`<3.0.1`

- jsPDF Denial of Service (DoS)
  - npm漏洞编号：`1107412`
  - 漏洞详细说明：https://github.com/advisories/GHSA-8mvj-3j78-4qmw
  - 漏洞等级：高危
  - 受影响的版本：`<=3.0.1`


**依赖关系**：

```mermaid
graph TD

node_html3pdf["html3pdf"] --> node_jspdf["jspdf (vulnerable)"]

```


**漏洞包所在目录**：
- `node_modules/jspdf`



## 中危漏洞 共计 **2** 个


  ### `dompurify`

**漏洞描述**：

- DOMPurify allows Cross-site Scripting (XSS)
  - npm漏洞编号：`1105772`
  - 漏洞详细说明：https://github.com/advisories/GHSA-vhxf-7vqr-mrjg
  - 漏洞等级：中危
  - 受影响的版本：`<3.2.4`


**依赖关系**：

```mermaid
graph TD

node_html3pdf["html3pdf"] --> node_jspdf["jspdf"]

node_jspdf["jspdf"] --> node_dompurify["dompurify (vulnerable)"]

```


**漏洞包所在目录**：
- `node_modules/jspdf/node_modules/dompurify`



  ### `esbuild`

**漏洞描述**：

- esbuild enables any website to send any requests to the development server and read the response
  - npm漏洞编号：`1102341`
  - 漏洞详细说明：https://github.com/advisories/GHSA-67mh-4wv8-2f99
  - 漏洞等级：中危
  - 受影响的版本：`<=0.24.2`


**依赖关系**：

```mermaid
graph TD

node__vitejs_plugin_vue["@vitejs/plugin-vue"] --> node_vite["vite"]

node_vite["vite"] --> node_esbuild["esbuild (vulnerable)"]

node__vitejs_plugin_vue_jsx["@vitejs/plugin-vue-jsx"] --> node_vite["vite"]

node_vite["vite"] --> node_esbuild["esbuild (vulnerable)"]

```


**漏洞包所在目录**：
- `node_modules/esbuild`






