# `vue3-element-admin`审计结果


您所审计的工程总共有 **9** 个风险漏洞。

其中：

- **严重漏洞**：共计 **2** 个
- **高危漏洞**：共计 **3** 个
- **中危漏洞**：共计 **4** 个
- **低危漏洞**：共计 **0** 个

> 说明：
> - **严重**漏洞被认为是极其严重的，应该立即修复。
> - **高危**漏洞被认为是严重的，应该尽快修复。
> - **中危**漏洞被认为是中等严重的，可以选择在时间允许时修复。
> - **低危**漏洞被认为是轻微的，可以根据自行需要进行修复。


下面是漏洞的详细信息:



## 严重漏洞 共计 **2** 个


  ### `form-data`

**漏洞描述**：

- form-data uses unsafe random function in form-data for choosing boundary
  - npm漏洞编号：`1106509`
  - 漏洞详细说明：https://github.com/advisories/GHSA-fjxv-7rqg-78g4
  - 漏洞等级：严重
  - 受影响的版本：`<2.5.4`


**依赖关系**：


- `vue3-element-admin -> node-sass -> request -> form-data`

**漏洞包所在目录**：
- `node_modules/request/node_modules/form-data`



  ### `request`

**漏洞描述**：

- Server-Side Request Forgery in Request
  - npm漏洞编号：`1096727`
  - 漏洞详细说明：https://github.com/advisories/GHSA-p8p7-x288-28g6
  - 漏洞等级：中危
  - 受影响的版本：`<=2.88.2`


**依赖关系**：


- `vue3-element-admin -> node-sass -> request`

**漏洞包所在目录**：
- `node_modules/request`



## 高危漏洞 共计 **3** 个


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


- `vue3-element-admin -> axios`

**漏洞包所在目录**：
- `node_modules/axios`



  ### `cross-spawn`

**漏洞描述**：

- Regular Expression Denial of Service (ReDoS) in cross-spawn
  - npm漏洞编号：`1104663`
  - 漏洞详细说明：https://github.com/advisories/GHSA-3xgq-45jj-v275
  - 漏洞等级：高危
  - 受影响的版本：`<6.0.6`


**依赖关系**：


- `vue3-element-admin -> @vue/cli-plugin-eslint -> yorkie -> execa -> cross-spawn`

**漏洞包所在目录**：
- `node_modules/yorkie/node_modules/cross-spawn`



  ### `mockjs`

**漏洞描述**：

- mockjs vulnerable to Prototype Pollution via the Util.extend function
  - npm漏洞编号：`1095258`
  - 漏洞详细说明：https://github.com/advisories/GHSA-mh8j-9jvh-gjf6
  - 漏洞等级：高危
  - 受影响的版本：`<=1.1.0`


**依赖关系**：


- `vue3-element-admin -> mockjs`

**漏洞包所在目录**：
- `node_modules/mockjs`



## 中危漏洞 共计 **4** 个


  ### `micromatch`

**漏洞描述**：

- Regular Expression Denial of Service (ReDoS) in micromatch
  - npm漏洞编号：`1098681`
  - 漏洞详细说明：https://github.com/advisories/GHSA-952p-6rrq-rcjv
  - 漏洞等级：中危
  - 受影响的版本：`<4.0.8`


**依赖关系**：


- `vue3-element-admin -> lint-staged -> micromatch`

**漏洞包所在目录**：
- `node_modules/lint-staged/node_modules/micromatch`



  ### `postcss`

**漏洞描述**：

- PostCSS line return parsing error
  - npm漏洞编号：`1094544`
  - 漏洞详细说明：https://github.com/advisories/GHSA-7fh5-64p2-3v2j
  - 漏洞等级：中危
  - 受影响的版本：`<8.4.31`


**依赖关系**：


- `vue3-element-admin -> @vue/cli-plugin-babel -> @vue/cli-service -> @vue/component-compiler-utils -> postcss`
- `vue3-element-admin -> @vue/cli-plugin-eslint -> @vue/cli-service -> @vue/component-compiler-utils -> postcss`
- `vue3-element-admin -> @vue/cli-plugin-router -> @vue/cli-service -> @vue/component-compiler-utils -> postcss`
- `vue3-element-admin -> @vue/cli-plugin-vuex -> @vue/cli-service -> @vue/component-compiler-utils -> postcss`
- `vue3-element-admin -> @vue/cli-plugin-babel -> @vue/cli-service -> vue-loader -> @vue/component-compiler-utils -> postcss`
- `vue3-element-admin -> @vue/cli-plugin-eslint -> @vue/cli-service -> vue-loader -> @vue/component-compiler-utils -> postcss`
- `vue3-element-admin -> @vue/cli-plugin-router -> @vue/cli-service -> vue-loader -> @vue/component-compiler-utils -> postcss`
- `vue3-element-admin -> @vue/cli-plugin-vuex -> @vue/cli-service -> vue-loader -> @vue/component-compiler-utils -> postcss`

**漏洞包所在目录**：
- `node_modules/@vue/component-compiler-utils/node_modules/postcss`



  ### `tough-cookie`

**漏洞描述**：

- tough-cookie Prototype Pollution vulnerability
  - npm漏洞编号：`1097682`
  - 漏洞详细说明：https://github.com/advisories/GHSA-72xf-g2v4-qvf3
  - 漏洞等级：中危
  - 受影响的版本：`<4.1.3`


**依赖关系**：


- `vue3-element-admin -> node-sass -> request -> tough-cookie`

**漏洞包所在目录**：
- `node_modules/tough-cookie`



  ### `webpack-dev-server`

**漏洞描述**：

- webpack-dev-server users' source code may be stolen when they access a malicious web site with non-Chromium based browser
  - npm漏洞编号：`1105256`
  - 漏洞详细说明：https://github.com/advisories/GHSA-9jgg-88mc-972h
  - 漏洞等级：中危
  - 受影响的版本：`<=5.2.0`

- webpack-dev-server users' source code may be stolen when they access a malicious web site
  - npm漏洞编号：`1105257`
  - 漏洞详细说明：https://github.com/advisories/GHSA-4v9v-hfq4-rm2v
  - 漏洞等级：中危
  - 受影响的版本：`<=5.2.0`


**依赖关系**：


- `vue3-element-admin -> @vue/cli-plugin-babel -> @vue/cli-service -> webpack-dev-server`
- `vue3-element-admin -> @vue/cli-plugin-eslint -> @vue/cli-service -> webpack-dev-server`
- `vue3-element-admin -> @vue/cli-plugin-router -> @vue/cli-service -> webpack-dev-server`
- `vue3-element-admin -> @vue/cli-plugin-vuex -> @vue/cli-service -> webpack-dev-server`

**漏洞包所在目录**：
- `node_modules/webpack-dev-server`






