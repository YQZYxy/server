# 服务器框架

C++17 多进程游戏服务器框架: CMake 构建, Python 统一脚本入口, Lua 业务脚本, Protobuf 协议, 配套 Web 管理面板与 Python AI Agent.

## 部署环境

| 项 | 说明 |
|---|---|
| 语言 | C++17 (必须 64 位), Lua 5.4 |
| 构建 | CMake >= 3.16, MSVC / GCC / Clang / MinGW |
| 通信 | 自定义二进制包 + Protobuf, TCP / WebSocket |
| 存储 | MySQL, 统一由 dbserver 访问 |
| 工具 | Python 3, `auto.py` |
| 前端 | React + TypeScript + Vite |
| 第三方库 | protobuf, abseil, sol2, nlohmann/json, cpp-httplib, tinyxml, zlib |

## 进程架构

| 进程 | 职责 |
|---|---|
| `gatewayserver` | 客户端唯一入口: HTTP/WebSocket, 静态页面与消息转发, 会话后端迁移 |
| `logicserver` | 业务主服: 运行 Lua |
| `dbserver` | 数据服: MySQL 连接池, 数据缓存与落库 |
| `globalserver` | 中心服: 集群中心, 分区中心与全局中心都用它 |
| 跨服 | 独立 `logicserver` 实例, 按 `server_id` 分段识别, 只跑 `logicserver + dbserver` |

```
客户端 --HTTP/WS--> gatewayserver --内部协议--> logicserver --SQL--> dbserver --> MySQL
                                                  |
                                集群(星型上行) --+--> hN (分区中心) --+
                                                  +--> cN (分区跨服) +--> haN (所属全局中心)
                                                  +--> bcN (大跨服) ---+
```

- 客户端只连接归属服网关, 整个游戏过程只有一条 WebSocket.
- 进入跨服场景时客户端连接不变, 由网关把后端 TCP 原子迁移到托管节点.
- `server_id` 分段: `1~40000` 普通服, `40001~42000` 小跨服, `42001~42800` 大跨服, `42801~42949` 保留.
- 集群为单向上行链: `sN` / `cN` 只连本分区中心 `hN`, `hN` 与 `bcN` 只连所属全局中心 `haN`.
  中心服只接受连接, 所以 `hN` 只会收到本分区的服务器, 每个 `haN` 只收到挂在自己名下的分区中心与大跨服.
- 支持多个全局服: 每个全局服有自己的中心 `haN` 和若干大跨服, 名下可以挂多个分区.
- 跨分区访问经所属全局中心转发 (`CLUSTER_FRAME_DEFAULT_TTL` 默认 8 跳足够).
- 一个实例目录可运行多个进程, 共用同一份配置.
- 实例目录名统一不带下划线: `s1` / `h1` / `c40001` / `ha0` / `bc42001`.

## 目录结构

```text
CMakeLists.txt            根构建脚本
CMakePresets.json         由 auto.py 生成
auto.py                   统一脚本入口 (命令行/调试)

globalserver/             全局服
gatewayserver/            网关服
logicserver/              逻辑服 
dbserver/                 数据服 

share/
  module/                 基础设施
  module/cluster/         集群
  module/scene/           场景与 AOI
  module/cross/           跨服
  proto/                  .proto 定义与 protoc
  protocol/               生成的 C++ 协议代码
  lua/                    Lua 运行时与 sol2 封装
  config/                 四服务器共用的 ServerConfig
  protobuf/ abseil/ ...   第三方库

luascript/                Lua 业务脚本
client/webui/             Web 管理面板 (React + TS + Vite)
client/agent/             Python AI Agent + 独立前端

config/                   公共配置, 实例清单, 逻辑配置, 配置表源文件
config/auto/               自动化脚本 (见「自动化脚本」)
sql/                      建表 SQL
lib/ include/             预编译库与第三方头文件
build/<类型>/              编译中间产物 (CMake 构建目录)
debug/ release/           工作目录: 二进制单份 + 各实例目录
```

## 自动化脚本

所有构建、部署、启停、代码生成、更新与运维都走同一入口 [auto.py](auto.py), 命令行与 GUI 共用同一套模块定义.

```bash
python auto.py              # Windows 打开 GUI, 其它平台进入命令行
python auto.py --cli        # 强制命令行
python auto.py --gui        # 强制 GUI (仅 Windows)
python auto.py --list       # 列出全部模块

python auto.py --cli --module build --option build_type=debug --option build_mode=incremental
python auto.py --cli --module deploy --option instances=s1 --option init_db=false
python auto.py --cli --module start --option instances=s1
python auto.py --cli --module backup_db --option instances=s1 --option schema_only=true
```

### 目录结构

```text
config/auto/
  autoconfig.json       脚本配置模板 (不入库的工作目录副本由它复制)
  core/                 通用层: 参数定义, 配置读写, 分区拓扑, 实例与数据库解析, 进程管理
  modules/              业务模块: 每个模块声明 OPTIONS 并实现 Run(context, options)
  gui/                  Windows Tk 界面: 通用参数表单 + 模块面板
  stress/               压测业务: 路径/协议/场景/指标/编排, 界面在 gui/stress_panel.py
```

`modules/` 按功能域分为子包:

```text
  builder/      编译, 编辑器配置生成
  deploy/       实例生成, 实例配置编辑, 工作目录
  generators/   协议与配置表生成 (protobuf / Lua 绑定 / Luban 导表 / MySQL 表定义)
  maintenance/  备份 / SQL 变更 / 合服 / 打包 / 状态 / GM
  process/      服务器启停, 日志跟随, 日志清理, 配置校验
  sync/         SVN 更新 / 热更
  doctor/       环境诊断
```

顶层只留不属于某一功能域的单文件模块 (`stress` `settings`). 分层方向固定: `auto.py` → `core/` → `modules/` → `gui/` + `stress/`, `core/` 不反向依赖上层.

### 模块一览

| 分类 | 模块 ID |
|---|---|
| 更新 | `svn_update` `hot_update` `validate_config` |
| 构建 | `build` `package` |
| 启停 | `start` `start_all` `stop` `stop_all` `restart` `restart_all` `logs` `clean_logs` `status` |
| 部署 | `work_dir` `deploy_config` `deploy` `reset_db` `workspace` |
| 代码生成 | `protobuf` `lua_bindings` `mysql_def` `config_table` |
| 数据库运维 | `backup_db` `restore_db` `sql_change` `merge_server` |
| 其它 | `gm` `stress` `doctor` `settings` |

### 配置

[config/auto/autoconfig.json](config/auto/autoconfig.json) 只是模板, 首次运行复制到工作目录, 之后读写工作目录副本.

| 节点 | 说明 |
|---|---|
| `project_root` | 仓库根目录 |
| `paths.*` | 实例清单, 公共配置, SQL, 逻辑配置, Lua, 前端, 备份, 运行库 |
| `build.*` | CMake 与生成器, 构建根目录, 默认类型/模式, 并行数, 调试实例 |
| `deploy.*` | 实例列表, 链接与跳过策略, MySQL 连接与初始化 |
| `service.*` | 启停列表, 超时, 日志窗口, 配置校验参数 |
| `protobuf.*` `lua_bindings.*` `mysql_def.*` | 各类代码生成的输入输出路径 |
| `config_table.*` | 配置表目录, Luban 路径与各输出目标 |
| `workspace.*` | 编辑器参数: 源码目录, include, 排除规则, 前端调试地址 |
| `stress.*` `package.*` | 压测与打包参数 |
| `ui.*` | 主题, 字体, 窗口尺寸与分隔条/参数区布局 |

模块参数自动回写配置, GUI 改过的值与勾选项下次打开继续生效. 工作目录选择记录在 `.vscode/autoworkdir.json`, 模块参数不再写入该文件. `.vscode` 下三个编辑器配置文件由 `workspace` 模块生成, 不入库; 编辑器参数保存在配置副本的 `workspace` 节点.

### 扩展模块

1. 在 [modules/](config/auto/modules) 对应子包新建模块类, 继承 `core.menu.Module`, 用 `Option` 声明参数.
2. 普通参数界面直接用 `Option` 生成; 需要自定义界面时覆盖 `CreatePanel` 返回 [gui/panel.py](config/auto/gui/panel.py) 的 `ModulePanel` 子类.
3. 复杂流程放进 `ModuleRunner` 子类, 避免 `Run` 过长.
4. 注册到 [modules/__init__.py](config/auto/modules/__init__.py) 的 `create_modules()`.

命令行菜单编号和 GUI 列表会自动更新. 实例多选用 `InstanceOption`, 确认开关用 `ConfirmOption`, 目标筛选用 `SelectTargets`, 不要各模块重复实现.

## 构建

```bash
python auto.py --cli --module build --option build_type=debug --option build_mode=incremental
python auto.py --cli --module build --option build_type=release --option build_mode=clean
python auto.py --cli --module build --option webui_only=true   # 只构建前端
```

流程: CMake 配置 -> 编译 -> 打包可执行文件与运行库 -> 前端构建 -> 同步实例资源到 `debug/` 或 `release/`.

## 部署与启停

```bash
# 创建实例目录 + 配置 + 数据库
python auto.py --cli --module deploy
python auto.py --cli --module deploy --option instances=s2
python auto.py --cli --module deploy --option force=true          # 删除重建
python auto.py --cli --module deploy --option update_config=true  # 只更新配置

# 启停
python auto.py --cli --module start --option instances=s1
python auto.py --cli --module start_all
python auto.py --cli --module stop --option instances=s1
python auto.py --cli --module restart --option instances=s1
python auto.py --cli --module logs --option instances=s1,s2 --option service=logicserver

# 数据库
python auto.py --cli --module reset_db --option instances=s2 --option assume_yes=true
```

工作目录结构 (以 s1 为例, 可执行文件与运行库只在工作目录保留一份):

```text
<work_dir>/                       # 只放可执行文件, 实例目录与公共配置
  autoconfig.json                 # 脚本配置副本
  serverbaseconfig.json           # 公共骨架
  serverlistconfig.json           # 分区清单
  gatewayserver.exe  logicserver.exe  dbserver.exe  globalserver.exe
  *.pdb  *.dll                    # 调试符号与运行库 (按平台: Windows .dll, Linux .so, macOS .dylib)
  s1/
    config/serverconfig.json      # 本实例差异, extends ../serverbaseconfig.json
    config/logicconfig/           # 逻辑服配置
    luascript/                    # Lua 脚本
    dist/                         # 网关前端资源
    runlog/                       # 启动进程日志与 pid
    log/                          # 日志
```

- 分区清单用 `globals[]` 描述全局服: 每项有一个全局中心 `haN` 与若干大跨服 `bcN`; `zones[]` 描述分区, 每项用 `"global": "haN"` 指定所属全局中心, `crosses[]` 可以有多个跨服.
- 一个全局服可以挂多个分区, 一个分区只属于一个全局服; 分区号池 `1~65534`, 全局中心固定占用 `65535`; 部署配置界面可以直接新增全局服/分区/跨服/大跨服, 也可以手工编辑, 注意端口与节点身份不能重复:

```json
"globals": [
  {
    "name": "全局服1",
    "hub": { "name": "ha0", "server_id": 1, "db_name": "xy_ha", "ports": { "rpc": 38029 } },
    "big_crosses": [
      {
        "name": "bc42001", "server_id": 42001, "db_name": "xy_bc42001",
        "executables": ["logicserver", "dbserver"],
        "ports": { "logic": 38022, "db": 38023, "rpc": 38024 }
      }
    ]
  },
  {
    "name": "全局服2",
    "hub": { "name": "ha2", "server_id": 2, "db_name": "xy_ha2", "ports": { "rpc": 38030 } },
    "big_crosses": []
  }
]
```

```json
{
  "zone_id": 2,
  "name": "分区2",
  "global": "ha0",
  "hub": {
    "name": "h2", "server_id": 1, "db_name": "xy_h_2",
    "ports": { "rpc": 38023 }
  },
  "crosses": [
    {
      "name": "c40002", "server_id": 40002, "db_name": "xy_c_40002",
      "ports": { "gateway": 38022, "logic": 38023, "db": 38024, "rpc": 38025 }
    }
  ],
  "servers": [
    {
      "name": "s3", "server_id": 3, "db_name": "xy_s3",
      "ports": { "gateway": 38026, "logic": 38027, "db": 38028, "rpc": 38029,"ue": 38030  }
    }
  ]
}
```

  生成后 `h2` 只接受本分区的 `s3` 与 `c40002`, 大跨服 `bc*` 经所属全局中心对所有分区可见.
- 已存在目录默认跳过; 数据库初始化只创建不存在的库, 清库使用 `reset_db`.
- 启动前同步 `config/logicconfig`、`luascript`、`client/webui/dist`, 源有变化才覆盖.
- `stop` 默认同时关闭 Vite, 可用 `--option webui=false` 保留.
- 配置验证: `python auto.py --cli --module validate_config --option instances=s1,s2`, 逐个在 `<工作目录>/.validate/` 隔离启动一次 logicserver.

## 开发工作流

### 协议 (Protobuf)

```
share/proto/*.proto
  -> python auto.py --cli --module protobuf
  -> share/protocol (C++) / luascript/proto (Lua) / client/webui/src/types/protobuf (TS)
```

改完 `.proto` 必须重新生成协议号常量与各语言代码.

协议号按下述域分段, 网关与逻辑服按域路由, 新增协议放进对应域即可:

| 号段 | 域 | 处理节点 | 适合放什么 |
|---|---|---|---|
| 0~9999 | 内部协议 | 进程间 (网关/DB/集群/会话迁移) | 客户端不可见 |
| 10000~19999 | UE 场景服 | UE 进程 | UE 注册与心跳 |
| 20000~29999 | 归属域 (Home) | **永远在归属服** | 登录/聊天/排行/心跳/邮件 |
| 30000~39999 | 角色域 (Role) | **跟着角色走** | 场景运行时+角色数据 |
| 40000~59999 | 预留 | - | - |

**只有两段执行策略**: 归属域(2xxxx)永远在归属服执行, 角色域(3xxxx)跟着角色当前所在节点执行.

归属域里需要改角色数据的玩法在角色跨服时不可用: 归属服此时只是只读代理, 这类玩法入口用 `Role:IsLocal()` 守卫, 跨服时直接拒绝. 纯查询类不受影响.

### 协议域怎么选

两个维度不能混: **协议域决定由哪个节点执行, 运行时状态决定谁能写角色数据**.

1. 要算全服/跨区的东西 -> **2xxxx 归属域**.
2. 其余一律 **3xxxx 角色域**, 人在哪就在哪执行, 归属服与托管节点共用同一套逻辑. 场景运行时和角色数据都放这里.

### 谁能写角色数据

**只看运行时状态, 和协议号无关.**

- 用 `Role:IsDataAuthority()` 判断: `LOCAL`(归属服角色) 与 `HOSTING`(托管角色) 都能写; `APPLYING`/`HOSTED`(迁移中)都不能写.
- 归属域 (2xxxx) 永远在归属服执行. 角色处于 `LOCAL` 时归属服自己承载, 归属域协议改数据是合法的; 跨服期间归属服只剩只读代理, `Save/ForceSave` 直接跳过(跨服节点也不落库, 见「角色数据存储」).
- 外部触发 (充值到账/后台补发/定时发奖) 不要跨节点推送: **先写落库的待领记录 (邮件/商店/奖励中心), 角色领取时由托管节点发放**. 领取协议是 3xxxx, 角色在哪都能领.

实例需求落点:

| 需求 | 场景/表现 | 领奖/掉落/扣道具 | 全服进度/排行 |
|---|---|---|---|
| 归属服活动 | 3xxxx (归属服执行) | 3xxxx (归属服执行, 加 `IsLocal` 守卫拒绝跨服角色) | 2xxxx |
| 跨服活动 | 3xxxx (托管节点执行) | 3xxxx (托管节点执行, 脏数据回传归属服落库) | 2xxxx |
| 充值/邮件发货 | - | 3xxxx 领取时落地 (待领记录落库, 幂等由业务自己记) | 2xxxx 记订单 |

### 托管节点故障回收

托管节点每 2 秒向有托管角色的归属服推一次节点级心跳(`CROSS_MSG_HOST_PING`), 归属服按 `logicserver.CrossHostLostSec`(默认 8 秒, 至少覆盖两个心跳周期) 判定死活:

- 心跳超时: 归属服释放托管会话并断开客户端, 客户端重连后走归属服场景, 由玩家重新进跨服; 跨服内存数据已随最后一次回传落到归属服库, 不会回退.
- 网关迁移失败: 网关回发 `MHT_SESSION_MIGRATE_FAIL_S` 给当前后端, 归属服释放托管会话并断开客户端, 同样走重连重进.
- 空闲回收: 托管角色断线超过 `CROSS_IDLE_ROLE_SEC`(300 秒) 仍未回来, 跨服节点按孤儿回收并通知归属服清理只读副本.
- 客户端兜底: 归属服收到失效场景进场请求(跨服场景或不存在)时下发 `MHT_SCENE_KICK_SC`, 客户端按回包里的场景重新进场, 不会再停在"正在进入场景".
- 停服顺序: 先停入口(网关), 再停跨服节点(把托管角色结算回各自归属服), 然后停归属服与中心(结算数据落地 + 角色落库), 最后停数据服.

### 会话迁移与数据权威

客户端只有一条 WebSocket, 跨服由服务器内部完成.

| 环节 | 做法 |
|---|---|
| 进场 | 归属服校验并 RPC 申请 -> 托管节点分场景回票据 -> 归属服把会话迁出(只留代理) -> 网关把后端 TCP 原子切到托管节点 -> 失败则回退原后端 |
| 上下行 | 归属域上行由托管节点转发回归属服; 归属服下行经角色出口 `SendMsgToUid/SendMsgToRole` 自动转给托管节点 |
| 数据 | 跨服节点只在内存持有权威数据, 不落库; 脏数据每 `CROSS_ROLE_SYNC_INTERVAL_SEC`(5 秒)回传归属服落库(`xy_sN`), 归属服内存保留副本 |
| 迁回 | 结算 RPC 把整份数据带回 -> `ApplyMigrateData` 整体覆盖归属服数据 -> 标记回归属服后立刻落库 |

### 角色数据存储

**角色数据只有一份持久化副本, 永远在归属服库.** 跨服库只存跨服共享数据(排行榜/竞技场/活动状态), 不存玩家角色数据.

| 节点 | 内存 | 落库 |
|---|---|---|
| 归属服 (角色归属服) | 权威 | `Save/ForceSave` -> `xy_sN` |
| 归属服 (角色托管在外) | 只读副本 | 被 `IsHosted()` 拦截 |
| 跨服节点 (承载角色) | 权威 | 被 `IsHosting()` 拦截, 改由定时回传 |

回传链路:

- `CrossSceneService::PushRoleSync` 每 5 秒扫一遍托管会话, 通过 `DirtyRoleDataProvider` 取脏数据; 没有变化的角色不占带宽.
- 归属服收到 `CROSS_MSG_ROLE_SYNC` 后走 `RoleManager::ApplyHostSyncData` -> `RoleModule::ApplyHostSync`, 覆盖内存副本并直接落库.
- 跨服崩溃最多丢一个回传周期(5 秒), 归属服库里的数据就是崩溃前最后一次回传的结果, 玩家重新进场据此恢复.

数据一致性要点:

- 迁回覆盖后必须清 Lua 缓存 (`OnRoleDataReload` -> `GLO.RoleData.ClearCache`).
- 归属服托管期间 `RoleModule::Save/ForceSave` 直接跳过, 不要在归属服改托管角色的数据.
- `RoleModule::MutableRoleData` 带断言, 托管期间拿到可写指针会直接断言失败.
- 幂等由业务自己维护 (充值/邮件这类记自己的单号, 放自己的模块数据或独立表).

### 场景分线

同一场景可以有多条分线, 每个分线是独立的运行时实例(独立实体表与 AOI), 共享同一份角色存档.

- 运行时键: `场景id * 1000 + 线号`, 线号 0 为主线路, 见 [scenekey.hpp](share/module/scene/scenekey.hpp). 线号必须小于 `SCENE_LINE_MAX(1000)`, 越界请求按自动选线处理.
- 单线人数上限取配置 `logicserver.LineMaxPlayers`, 满员后自动开新线.
- 自动选线: 进场时 `MmoWorld::AllocateLine` 选第一条未满的线.
- 指定选线: `P_SceneEnter_CS.line_id` 传非 0 时按指定线进入, 客户端结果在 `P_SceneEnter_SC.line_id` 返回.
- 跨服类型: 地图配置 `scene_type` 为跨服时按跨服承载, `cross_type` 取 `1`(小跨服)/`2`(大跨服), 未配置按小跨服
- 跨进程分线: 不同线可以落在不同节点上, 因为托管节点本身由 ClusterRouter 按负载选择;
  跨线/跨节点转移复用同一套会话迁移.
- 分线只切运行时状态, 不切存档; 角色域协议与分线无关, 始终跟随角色当前托管节点.
- 场景归属: 跨服场景只在托管节点承载, 归属服场景只在归属节点承载; 客户端请求与角色实际托管节点不一致时下发 `MHT_SCENE_KICK_SC` 纠正.

存库数据,角色持久化数据,复用数据应尽量使用Protobuf结构.

### 注意事项

- 归属域 (2xxxx) 里直接改 `RoleData`: 角色跨服时不落库也不迁回, 数据静默丢失. 改角色数据的协议放 3xxxx 角色域, 或先写待领记录让角色领取.
- 归属域里用 `SendMsg(netid, ...)` 回包: 角色跨服时连接不在本节点, 回包必丢. 统一用 `SendMsgToUid / SendMsgToRole`.
- 托管节点上创建归属服场景: 已由场景归属校验拦住, 只会下发 `MHT_SCENE_KICK_SC` 纠正, 不要绕开.
- 迁回后继续用旧 Lua 缓存: `ApplyMigrateData` 会触发 `OnRoleDataReload` 清缓存, 自己新建的缓存也要跟着失效.
- 外部触发直接跨节点推送角色数据: 会引入跨节点事务和重复发放风险, 改成落库待领记录 + 托管节点领取落地.
- 新协议号放错域: 落到 2xxxx 归属域会被路由回归属服, 跨服期间在归属服执行时角色只是只读代理, 改了不落库; 场景运行时或角色数据一律放 3xxxx 角色域.
- 把协议域当成数据权限: 协议域只决定谁执行, 能否写数据只由 `IsDataAuthority()` 决定, 两者无关.

### 配置表 (Luban)

```
config/配置表/*.xlsx
  -> python auto.py --cli --module config_table
  -> luascript/config (Lua) + config/logicconfig (JSON)
```

Luban 工具位于 [config/配置表/luban](config/配置表/luban), 配置为 `__luban__.conf`, 表定义在 `__tables__.xlsx`.

### 数据库

```
sql/xy.sql           最新完整表结构 (基准)
sql/sql_change.sql   表结构变更 (新增/修改表写这里)
  -> python auto.py --cli --module mysql_def
  -> dbserver/db/mysqltabledef.hpp
```

每个实例一个库: 普通服 `xy_sN`, 分区中心 `xy_h_N`, 跨服 `xy_c_N`. 表结构一致, 但 **`role_data` / `item_list` 这类玩家数据只有归属服库会写**; 跨服库只用排行榜/竞技场/活动状态这些跨服共享表.

### Lua

- [share/lua](share/lua): 通用 Lua 框架与 sol2 封装.
- [luascript](luascript): 业务脚本, 入口 `main.lua`
- C++  sol2 封装新接口后执行 `python auto.py --cli --module lua_bindings` 更新绑定声明, C++绑定函数全局导出在 `cppbindings.lua`.

## 配置体系

- [config/serverbaseconfig.json](config/serverbaseconfig.json) 是公共骨架, [config/serverlistconfig.json](config/serverlistconfig.json) 是分区清单 (分区结构/实例名称/端口/数据库).
- 实例配置用 `extends` 继承骨架, 相对路径以配置文件所在目录为基准. 实例在 `<work_dir>/<名>/config/` 下, 骨架在工作目录.
- 对象递归合并, 数组和标量整体覆盖, 支持 `"extends": ["a.json","b.json"]`.
- `cluster.service` 声明进程身份后, 平铺的 `node/rpc` 即该服务配置; 与 `services` 同时存在时 `services` 优先.
- `ListenIP` 为本进程监听标识, `ConnectIP` 为其它进程连接本进程的地址, 单机部署两者一致.
- `logicserver.LineMaxPlayers` 单条分线角色上限, 满员自动开新线; `logicserver.CrossHostLostSec` 托管节点心跳超时秒数, 超时即判定托管节点死亡并把角色收回归属服.
- 一个实例目录共用一份 `serverconfig.json`: 网关/逻辑/数据服的三段配置由实例按实际启动的进程写入, 中心服只写 `cluster` 段. 各段按角色可选, 缺失段使用代码内建默认值.
- 集群通信统一走 `cluster.rpc` 端口; 逻辑服不直连全局服.
- 全局中心固定使用分区号 `65535`, 多个全局中心靠不同的 `server_id` 区分; 分区中心与大跨服只连 `zones[].global` 指定的全局中心.
- `ports.rpc` 设为 `0` 即视为不加入集群: 该实例 `cluster.rpc.enabled=false`, 无 `peers`, 可单服归属服运行; `hN` 的 `rpc` 为 `0` 时其下分区服也连不上中心.
- 部署配置可在 GUI 或 `--module deploy_config` 中编辑, 保存前校验端口、`server_id`、库名与必填字段.

```json
"cluster": {
  "node": { "zone_id": 1, "instance_id": 1 },
  "rpc": { "enabled": false, "listen_port": 0, "peers": [] },
  "merged_server_ids": [2, 3],
  "services": {
    "logicserver": { "node_type": 2, "server_id": 1, "instance_id": 1 }
  }
}
```

启用集群时: 全局服作为中心 (`rpc.enabled=true` + `listen_port`), 逻辑服 `peers` 填全局服节点, 所有节点使用相同 `auth_token`.

## 客户端接入

- 生产: 浏览器打开 `http://<网关IP>:<网关端口>/`, s1 默认 `38001`, 页面与 `/config/*`、`/api/servers`、`/ws` 均由网关提供.
- 选服: 网关从 `../serverlistconfig.json` 里取本网关所在分区的 `servers`, 返回 `{servers:[{name, server_id, ip, port}]}`, 不会列出别的分区.
- 开发: `npm run dev` 默认代理 `http://127.0.0.1:38001`, 可用 `VITE_GATEWAY_URL` 覆盖; 启服模块会自动指向所选网关.

## 框架分层

```text
share/module          基础设施: 日志 / 配置 / 定时器 / 网络 / WebSocket / 线程池 / 排行榜 / 活动框架 / 模块生命周期
share/module/cluster   集群: 节点身份 / RPC 帧 / 路由 / 集群管理
share/module/scene     场景: 场景实例 / AOI / 场景管理器
share/module/cross     跨服: 托管 / 结算 / 跨服角色查询
各服务器目录           业务实现: 网关 / 数据 / 全局 / 逻辑 / 战斗
```

扩展新能力的约定:

1. 集群/跨服/场景类框架组件分别放 `share/module/cluster`、`share/module/cross`、`share/module/scene`, 通用业务框架 (活动/排行榜这类) 放 `share/module`, 都不反向依赖具体服务器.
2. 集群能力由 `ClusterHost` 按配置创建和启停, 未启用时不实例化、不占端口; 其他组件由业务层自行初始化.
3. 跨节点通信注册独立 `CLUSTER_CHANNEL_CUSTOM + n` 通道.
4. 需要持久化时使用独立状态, 支持断点恢复.
5. 纯计算能力放 `share/module`, 通过 `ModuleManager` 注册, 参考 `ComputeModule`.

## 集群与跨服

- 节点身份: `ClusterNodeId{zone_id, server_id, node_type, instance_id}`.
- `ClusterManager` 负责连接、握手、心跳、路由转发与 RPC; `ClusterRouter` 负责直连/中心转发/按分区选节点; 跨服节点由 `CrossManager::SelectCrossSceneNode` 按负载选择. 节点表握手时立即交换, 之后每 5 秒周期同步一次, 保证深层节点也能看到非直连节点的上下线.
- 跨服组件: `CrossManager` (归属服申请进场、下发票据、结算、失联回收、脏数据落地)、`CrossSceneService` (跨服分配场景、内存持有角色、回传脏数据、空闲回收)、`CrossDataQuery` (按 uid 中的归属服 RPC 查询).
- 跨服会话按完整节点标识 (`ClusterNodeId`, 含分区/服务器/类型/实例) 寻址, 跨分区大跨服与多逻辑实例部署都能精确回发; 场景跨服类型取地图配置 `cross_type`, 未配置按小跨服.
- 计时口径: 跨服/集群内部所有超时、心跳、空闲、对账、迁回等待一律用 `Time::Instance().GetSteadyMillisecond()`, 系统校时不会导致误判; 需要下发给客户端或跨进程比较的绝对过期时间(票据/令牌)仍用墙钟秒, 两端才能比较.

权威边界:

| 事项 | 执行方 | 数据权威 |
|---|---|---|
| 客户端连接与转发 | 网关 (单后端, 迁移时原子切换) | - |
| 角色数据 (等级/背包/装备/货币) | **当前托管节点** | 归属服库 (跨服只改内存, 脏数据回传归属服落库) |
| 归属域业务 (聊天/排行/匹配/订单去重) | 归属服 | 归属服 |
| 场景位置/移动/AOI/伤害/技能结算 | 当前托管节点 | 当前托管节点 |
| 掉落入包/领奖落地 | 当前托管节点 | 当前托管节点 (跨服时随迁回带回) |

进场流程: 归属服校验资格 -> RPC 向跨服申请名额 -> 跨服分配场景/分线并返回票据 -> 归属服标记角色迁出(只留只读代理) -> 网关把该会话的后端连接切到托管节点并做 `SESSION_AUTH` 认证 -> 客户端在跨服场景内继续收发, 不需要任何本地切换动作.

迁回流程: 客户端申请离场 -> 跨服节点打包整份角色数据 `CROSS_MSG_SETTLE` -> 归属服缓存待落地数据并回票据 -> 网关把后端切回归属服 -> `SESSION_AUTH` 认证时落地数据、清 Lua 缓存、落库.

崩溃恢复: 跨服内存数据丢失, 但脏数据已按 5 秒周期回传归属服库. 玩家重新进场时归属服把库里最新的角色数据带过去, 跨服直接按它建角色, 最多丢一个回传周期.

顶号: 角色托管在跨服时归属服 `netid` 为 0, 由跨服节点在 `BindHostRoleConnection` 里发现旧连接并下发 `P_KickOut_SC` 后关闭.

合服:

- 流程: 停服 -> 外部工具把源服数据导入目标库 -> 把旧服 id 写入 `cluster.merged_server_ids` -> 启动目标服.
- `ClusterHost::Init` 自动装载重定向, 路由与分区查询遇到旧服 id 自动指向主服.
- 本进程 `node.server_id` 就是主服 id, `merged_server_ids` 只写被合掉的旧服 id.
- 保留源服 uid: `uid = server_id * 100000 + role_id`, 创角取最大值时按归属服 uid 区间查询.
- 登录查库与账号列落库统一按 `用户名_s服务器id` 拼接(如 `abc_s1`), `role_data.username` / `role_login.user_name` 存带后缀的名字, `base_info.user_name` 与业务逻辑仍用原始账号名.

## 活动

`share/module/activity` 只负责活动开关, 具体玩法由继承 `IActivity` 实现.

- 状态机: `CLOSED -> PREPARE -> RUNNING -> SETTLE -> FINISHED`.
- 时间模式: `MANUAL` / `ABSOLUTE` / `OPEN_DAY` / `DAILY` / `WEEKLY` / `MONTHLY` / `WEEKDAY_RANGE`, 跨服活动只允许 `ABSOLUTE` 或循环模式.
- 持久化: 状态存 `activity_state` 表 (`server_id + config_id` 唯一), 变化后按间隔批量落库, 重启按 `config_id` 恢复.
- 配置表: `config/配置表/活动开关.xlsx` 导出 `activityconfig.json` 与 `activitytimeconfig.json`.
- 个人进度挂在 `PB_RoleData.growth.activity`, C++ 侧管理全局表与状态, Lua 侧 `GLO.ActivityData` 读写个人数据.

## 场景 / MMO / 战斗

- `SceneManager` / `Scene` / `AoiGrid`: 场景创建、实体归属、移动推进、九宫格视野, 不含玩法.
- `MmoWorld`: 场景内角色状态、移动推进、攻击与技能流程、死亡判定, 不写库; 数据以 `RoleModule` 为准.
- `GasBattleBridge`: 伤害计算交给 GAS (`AbilityManager` + `abilityconfig.json`), MMO 只负责扣血、死亡与广播.
- `ComputeModule`: 独立工作线程, 提供 A* 寻路、AOI 范围查询、AI 预算; 输入必须是只读快照, 结果通过 `PostMsg` 回主线程.
- 回合制按 `lineup` 出战, MMO 按 `base_info.hero_id` 出战.
- 移动同步按角色限流 `MMO_MOVE_BROADCAST_INTERVAL`(10Hz), 客户端上报频率再高也只按这个节奏扇出视野包; 客户端按 10Hz 插值, 不会看到跳帧.
- 同步 LOD: 视野内 `MMO_SYNC_NEAR_RANGE`(160, 约 5 格)内全速同步, 中距离按 `MMO_SYNC_MID_STRIDE`(1/3 个广播周期)抽样, 且每个移动者错开抽样相位; 单条移动事件最多带 `MMO_SYNC_MAX_VIEWERS`(64) 个最近接收者. 进入/离开视野与战斗事件不受抽样影响.
- 连接级批量下发(逻辑服侧): 一次逻辑帧内同一个玩家要收的多条同步包(`MmoSyncSender`)按连接拼成一段连续字节流, 只做一次入队; `Network::SendFramed` 直接接收已带长度头的流, IO 线程把同一连接的待发数据合并成一次 `send`.
- 连接级批量写出(网关侧): 每个 WS 会话只维护一段连续发送缓冲, 帧直接追加在后面; `SendWsData` **只入队不发送**, 由写事件与 `FlushPendingSessions` 在 IO 线程统一写出, 一次 `send` 覆盖整段缓冲. 主线程不再承担发送系统调用, `WsModule` 也不再每包构造一个临时字符串.

## 启动流程

```text
启动: main -> ModuleManager 注册 (Log/Timer/Network/Compute/ServerModule) -> Init -> Start -> RunMainLoop
初始化: ConfigManager -> ClusterHost (装载合服重定向, 创建 Cluster) -> MmoWorld (创建 SceneManager) -> Lua 与数据库准备 -> Listen -> 连接 DB/Global
网络: IO 线程按 endpoint_id 分发 -> 客户端走 Server/MsgManager, 集群走 ClusterManager (握手/心跳/RPC)
关闭: Server.Stop -> 跨服结算遣返 -> 归属服结算落地 -> 角色/全局数据落库 -> ClusterHost.Stop -> LuaRuntime 关闭 -> ModuleManager 停止工作线程
```

## 编码规范

- 函数名/类名: 大驼峰 `MysqlConnectionPool`; 参数: snake_case `mysql_connection_pool`; 成员: `m_` + 名字 `m_conn`.
- 全局常量/宏/枚举成员: 全大写加下划线 `SERVER_ID_MAX`,禁用魔法数字.
- 枚举使用裸 `enum`, 不用 `enum class`, 成员名自带类型前缀.
- 大括号另起新行 (Allman 风格), 注释统一 `//`.
- 中文注释使用英文标点.
- 存库数据,角色持久化数据,复用数据,协议结构应尽量使用Protobuf结构.
