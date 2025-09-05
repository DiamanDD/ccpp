declare type Nullable<T> = T | null;

declare type Maybe<T> = T | undefined;

declare type KeyOf<T extends Record<string | number | symbol, any>> = keyof T;

declare type ValueOf<T extends Record<string | number | symbol, any>> = T[KeyOf<T>];

declare type MappedType<T extends Record<string | number | symbol, any>> = {
  [key in keyof T]: T[key];
};

declare type ConstructorType<T = unknown> = T extends abstract new (...args: any[]) => any
  ? T
  : T extends { new (): unknown }
    ? T
    : never;

declare type Constructor<T = unknown> = ConstructorParameters<T>['length'] extends 0
  ? new () => T
  : new (...args: ConstructorParameters<T>) => T;
declare type Constructable<T> = T extends new (...args: any[]) => any ? Constructor<T> : never;
type Tuple<T, N, R extends T[] = []> = R['length'] extends N ? R : Tuple<T, N, [...R, T]>;

type DefaultObject = Record<string, any>;
type ActionCustomProperties = { uniqueActionID?: number };

/** Документация метрики {@link https://yandex.ru/support/metrica/objects/method-reference.html} */
declare namespace ym {
  interface Event {
    (counterId: number, eventName: 'init', parameters: InitParameters): void;

    (counterId: number, eventName: 'addFileExtension', extensions: string | string[]): void;

    <CTX>(counterId: number, eventName: 'extLink', url: string, options?: ExtLinkOptions<CTX>): void;

    <CTX>(counterId: number, eventName: 'file', url: string, options?: FileOptions<CTX>): void;

    (counterId: number, eventName: 'getClientID', cb: (clientID: string) => void): void;

    <CTX>(counterId: number, eventName: 'hit', url: string, options?: HitOptions<CTX>): void;

    <CTX>(counterId: number, eventName: 'notBounce', options?: NotBounceOptions<CTX>): void;

    (counterId: number, eventName: 'params', parameters: VisitParameters | VisitParameters[]): void;

    <CTX>(
      counterId: number,
      eventName: 'reachGoal',
      target: string,
      params?: VisitParameters,
      callback?: (this: CTX) => void,
      ctx?: CTX,
    ): void;

    (counterId: number, eventName: 'setUserID', userID: string): void;

    (counterId: number, eventName: 'userParams', parameters: UserParameters): void;
  }

  interface VisitParameters extends DefaultObject {
    order_price?: number | undefined;
    currency?: string | undefined;
  }

  interface UserParameters extends DefaultObject {
    UserID?: number | undefined;
  }

  interface InitParameters {
    accurateTrackBounce?: boolean | number | undefined;
    childIframe?: boolean | undefined;
    clickmap?: boolean | undefined;
    defer?: boolean | undefined;
    ecommerce?: boolean | string | any[] | undefined;
    params?: VisitParameters | VisitParameters[] | undefined;
    userParams?: UserParameters | undefined;
    trackHash?: boolean | undefined;
    trackLinks?: boolean | undefined;
    trustedDomains?: string[] | undefined;
    type?: number | undefined;
    ut?: 'noindex' | undefined;
    webvisor?: boolean | undefined;
    triggerEvent?: boolean | undefined;
  }

  interface ExtLinkOptions<CTX> {
    callback?(this: CTX): void;

    ctx?: CTX | undefined;
    params?: VisitParameters | undefined;
    title?: string | undefined;
  }

  interface FileOptions<CTX> {
    callback?(this: CTX): void;

    ctx?: CTX | undefined;
    params?: VisitParameters | undefined;
    referer?: string | undefined;
    title?: string | undefined;
  }

  interface HitOptions<CTX> {
    callback?(this: CTX): void;

    ctx?: CTX | undefined;
    params?: VisitParameters | undefined;
    referer?: string | undefined;
    title?: string | undefined;
  }

  interface NotBounceOptions<CTX> {
    callback?(this: CTX): void;

    ctx?: CTX | undefined;
  }
}

/** Документация метрики {@link https://yandex.ru/support/metrica/objects/method-reference.html} */
declare const ym: ym.Event | undefined;

/**
 * Документация DtrumApi
 * {@link https://www.dynatrace.com/support/doc/javascriptapi/interfaces/dtrum_types.DtrumApi.html}
 * */
declare namespace Dtrum {
  interface DtrumApi {
    actionName(actionName: string, actionId?: number): ActionNameResult;

    addActionProperties(
      parentActionId: number,
      javaLong?: ActionCustomProperties & PropertyMap<number>,
      date?: PropertyMap<Date>,
      shortString?: PropertyMap<string>,
      javaDouble?: PropertyMap<number>,
    ): void;

    addEnterActionListener(listener: ActionEnterListener): void;

    addLeaveActionListener(listener: ActionLeaveListener): void;

    addPageLeavingListener(listener: () => void): void;

    addVisitTimeoutListener(listener: () => void): void;

    beginUserInput(domNode: string | HTMLElement, type: string, addInfo?: string, validTime?: number): DtRumUserInput;

    disable(): void;

    disablePersistentValues(remember: boolean): void;

    disableSessionReplay(): void;

    enable(): void;

    enableManualPageDetection(): void;

    enablePersistentValues(): void;

    enableSessionReplay(ignoreCostControl: boolean): void;

    endSession(): void;

    endUserInput(userInputObject: DtRumUserInput): void;

    enterAction(actionName: string, actionType?: string, startTime?: number, sourceUrl?: string): number;

    enterXhrAction(type: string, xmode?: 0 | '1' | '2' | '3', xhrUrl?: string): number;

    enterXhrCallback(actionId: number): void;

    getAndEvaluateMetaData(): Record<string, unknown>[];

    identifyUser(value: string): void;

    incrementOnLoadEndMarkers(): void;

    leaveAction(actionId: number, stopTime?: number, startTime?: number): void;

    leaveXhrAction(actionId: number, stopTime?: number): void;

    leaveXhrCallback(actionId: number): void;

    markAsErrorPage(responseCode: number, message: string): boolean;

    markXHRFailed(responseCode: number, message: string, parentActionId?: number): boolean;

    now(): number;

    registerPreDiffMethod(method: () => void): void;

    removeEnterActionListener(listener: ActionEnterListener): void;

    removeLeaveActionListener(listener: ActionLeaveListener): void;

    reportCustomError(key: string, value: string, hint?: string, parentingInfo?: number | boolean): void;

    reportError(error: string | Error, parentActionId?: number): void;

    sendBeacon(forceSync: boolean, sendPreview: boolean, killUnfinished: boolean): void;

    sendSessionProperties(
      javaLongOrObject?: PropertyObject | PropertyMap<number>,
      date?: PropertyMap<Date>,
      shortString?: PropertyMap<string>,
      javaDouble?: PropertyMap<number>,
    ): void | PropertiesSendingReport;

    sendSignal(forceSync: boolean, sendPreview: boolean, killUnfinished: boolean): void;

    setAutomaticActionDetection(enabled: boolean): void;

    setLoadEndManually(): void;

    setPage(newPage: APIPage): number;

    signalLoadEnd(): void;

    signalOnLoadEnd(): void;

    signalOnLoadStart(): void;

    startThirdParty(type: ResourceSummaryTypes, url: string): void;

    stopThirdParty(url: string, success: boolean, start?: number, stop?: number): void;
  }

  type ActionNames = {
    SUCCESS: 0;
    ACTION_NOT_FOUND: 1;
    INVALID_ACTION_NAME: 2;
    INVALID_ACTION_ID: 3;
  };

  type ActionNameResult = ActionNames[keyof ActionNames];

  type ResourceSummary = {
    CSS: 'c';
    CUSTOM: 'y';
    IMAGES: 'i';
    OTHER: 'o';
    SCRIPTS: 's';
  };

  type ResourceSummaryTypes = ResourceSummary[keyof ResourceSummary];

  type AllowedMapTypes = Date | string | number;

  type ActionEnterListener = (
    actionId: number,
    starttime: number,
    isRootAction: boolean,
    element?: HTMLElement,
  ) => void;

  type ActionLeaveListener = (actionId: number, stoptime: number, isRootAction: boolean) => void;

  type Property<T> = {
    public?: boolean;
    value: T;
  };

  type PropertyMap<T> = {
    [key: string]: Property<T> | T;
  };

  type DtRumUserInput = {
    info: string;
    name: string;
    target?: string | EventTarget;
    title: string;
  };

  type PropertyObject = {
    date?: PropertyMap<Date>;
    javaDouble?: PropertyMap<number> & ActionCustomProperties;
    javaLong?: PropertyMap<number>;
    shortString?: PropertyMap<string>;
  };

  type FailedProperty = {
    key: string;
    reason: string;
  };

  type SuccessfulProperty = {
    key: string;
    value: AllowedMapTypes;
  };

  type PropertiesSendingReport = {
    failedProperties: FailedProperty[];
    info: string;
    sentProperties: SuccessfulProperty[];
  };

  type APIPage = {
    group: string;
    name: string;
  };
}

{
  interface WebChatService {
    sendTextMessage(msg: string): void;

    open(): void;

    toggle(): void;
  }
}

declare const __getWebChatService: () => WebChatService;

/**
 * Документация DtrumApi
 * {@link https://www.dynatrace.com/support/doc/javascriptapi/interfaces/dtrum_types.DtrumApi.html}
 * */
declare let dtrum: Dtrum.DtrumApi | undefined;
declare interface Bizone {
  api(type: 'auth' | 'sendSessionId', value: string): void;
}

declare interface Window {
  bfd?: Bizone;
  CDNOrigin: string;
  __getWebChatService: () => WebChatService;
  /**
   * ID экшена при инициализации приложения
   *  */
  initDtrumActionId: number | undefined;
  /**
   * ID экшена для отлова ошибок каркаса при инициализации приложения
   *  */
  '-AppErrorHandlingActionId': number | undefined;
  /** Документация DtrumApi {@link https://www.dynatrace.com/support/doc/javascriptapi/interfaces/dtrum_types.DtrumApi.html} */
  dtrum?: Dtrum.DtrumApi;
  /** Документация метрики {@link https://yandex.ru/support/metrica/objects/method-reference.html} */
  ym?: ym.Event;
  /** Пробрасываются при использовании в WebView */
  MapJsInterface?: {
    /** Используется вместо `navigator.share` в WebView */
    share: (string: string) => void;
    /** Используется вместо `geo:${latitude},${longitude}` ссылок в WebView */
    showRoute: (latitude: number, longitude: number) => void;
  };
  webkit?: {
    /** Хендлеры, для отправки сообщений из WebView в браузер */
    messageHandlers?: {
      [key: string]: {
        postMessage?: (data: string) => void;
      };
    };
  };
  AndroidWebViewHandler?: {
    sendMessage?: (data: string) => void;
  };
  mf_1488_legacy: {
    get(modulePath: string): Promise<() => any>;
    init: (shareScope?: { default?: typeof __webpack_share_scopes__ }) => Promise<void>;
  };
  mf_1488_core: {
    get(modulePath: string): Promise<() => any>;
    init: (shareScope?: { default?: typeof __webpack_share_scopes__ }) => Promise<void>;
  };
  host: typeof window.mf_1488_legacy;
  mf_1488_host: typeof window.mf_1488_core;
  _coreSettings?: Record<string, Record<string, string>>;
}

interface VirtualKeyboardEvent extends Event {
  readonly target: VirtualKeyboard;
}

interface VirtualKeyboardEventMap {
  geometrychange: VirtualKeyboardEvent;
}

interface VirtualKeyboard extends EventTarget {
  overlaysContent: boolean;
  boundingRect: DOMRect;

  addEventListener<K extends keyof VirtualKeyboardEventMap>(
    type: K,
    listener: (this: VirtualKeyboard, ev: VirtualKeyboardEventMap[K]) => any,
  ): void;

  removeEventListener<K extends keyof VirtualKeyboardEventMap>(
    type: K,
    listener: (this: VirtualKeyboard, ev: VirtualKeyboardEventMap[K]) => any,
  ): void;

  ongeometrychange: ((this: VirtualKeyboard, ev: VirtualKeyboardEvent) => any) | null;
  show: () => void;
  hide: () => void;
}

declare interface Navigator {
  standalone?: boolean;
  virtualKeyboard: VirtualKeyboard;
  userAgentData?: {
    brands: { brand: string; version: string }[];
    mobile: boolean;
    platform: string;
  };
}

declare const __webpack_share_scopes__: Record<
  string,
  Record<string, { loaded?: 1; get: () => Promise<unknown>; from: string; eager: boolean }>
>;

declare global {
  interface ServiceContainerDescriptor extends import('mf_1488_core/ServiceLocator').ServiceContainerCore {}
}

declare module "mf_1488_core/TechMetricsService" {
class TechMetricsService {
constructor()
private static instance: TechMetricsService
/**
   * Массив метрик, ожидающих отправки на бэк
   * @type {Stack}
   * @private
   */
private stack: Stack
/**
   * Массив имен уже отправленных метрик
   * @type {Array<Metric["name"]>}
   * @private
   */
private sentMetricsNamesArray: string[]
/**
   * Тег платформы, домешивается к любой отправляемой метрике автоматически
   * @type {PlatformTag}
   * @private
   */
private platformTag: PlatformTag
private observable: IObservable<[TechMetricsEvent]>
private config: Config
private mode: WorkMode
/**
   * Счетчик количества неудачных запросов к бэкенду (максимальное число перезапросов)
   * @type {number}
   * @private
   */
private sendRetryCout: number
private idleCallbackId: number
private unsubscribe: () => void
/**
   * Публичное поле, позволяющее проверить инициализированн ли инстанс
   * @type {boolean}
   */
isInitiated: boolean
/**
   * Статичный метод, позволяющий получить инстанс TechMetricsService
   * @returns {TechMetricsService}
   */
static getInstance(): TechMetricsService
/**
   * Возвращает текущий режим работы
   * @returns {WorkMode}
   */
get currentMode(): WorkMode
/**
   * Метод инициализации инстанса сервиса. Осуществляет проверку переданного конфига. Препятствует повторной инициализации
   * @param {Config} config - в случае передачи невалидного конфига будет выброшена ошибка.
   */
 init(config: Config): undefined
/**
   * Метод для изменения режима работы
   * @param {WorkMode} mode - режим работы
   */
 changeWorkMode(mode: WorkMode): void
/**
   * Валидация переданного при инициализации конфига
   * @param {Config} config
   * @returns {false | 0 | boolean}
   * @private
   */
private isValidConfig(config: Config): boolean | 0
/**
   * Метод для добавления метрики в стек, отправка осуществляется автоматически в режиме active.
   * Отправка может осуществляться с задержкой.
   * @param {Metric} metrics - метрика или массив метрик
   */
private add(metrics: Metric): void
private add(metrics: Array<Metric>): void
private add(metrics: Metric | Array<Metric>): void
/**
   * Метод для отправки собранных метрик на сервер. Отправка осуществляется во время простоя браузера.
   * Если передан параметр force = true, то отправка осуществляется немедленно, без requestIdleCallback.
   * В случае неудачной отпрвки метрики не удаляются из стека.
   * Метод модифицирует sendRetryCout - максимальное число перезапросов при ошибке
   * @param {boolean} force
   * @private
   */
private send(force?: any): undefined
/**
   * Метод для определения тега платформы
   * @returns {Value | "Web_Mobile_iOS" | "Web_Mobile_Android" | "Web_Desktop" | "Hybrid_iOS" | "Hybrid_Android" | "Luna_Android"}
   * @private
   */
private getPlatformTag(): "Luna_iOS" | "Luna_Android" | "Hybrid_iOS" | "Hybrid_Android" | "PWA_Android" | "PWA_iOS" | "Web_Mobile_Android" | "Web_Mobile_iOS" | "Web_Desktop"
/**
   * Метод для установки начальной метки для вычисления дельты. Только для метрик типа TimerMetric
   * @param {MarkId} id - уникальный идентификатор метки, строка вида рис_субо_название/описание, например 1488_webcore1_load_main_page
   */
 markStart(id: MarkId): void
/**
   * Метод для установки конечной метки для вычисления дельты и отправки метрики;
   * @param {Omit<TimerMetric, "value">} metric - объект с параметрами технической метрики,
   * для вычисления дельты TimerMetric значение value передавать не нужно, разница между конечной и стартовой метрикой будет рассчитана автоматически по id
   * @param {MarkId} id - идентификатор метки (должен совпадать с id стартовой метки, если не передан startId)
   * @param {MarkId} startId - необязательный параметр, позволяет вручную указать id стартовой метрики
   */
 markEnd(metric: Omit<TimerMetric, 'value'>, id: MarkId, startId?: MarkId): void
/**
   * Отправка метрики, не требующая вычисления дельты
   * @param {Metric} metric - метрика для отправки
   */
 mark(metric: Metric): void
}
type BasicMetric = {
  name: string;
  tags?: Record<string, string>;
};
type Stack = Array<Metric>;
type PlatformTag = (typeof PLATFORM_TAG)[keyof typeof PLATFORM_TAG];
const PLATFORM_TAG: { readonly LUNA_ANDROID: "Luna_Android"; readonly LUNA_IOS: "Luna_iOS"; readonly HYBRID_ANDROID: "Hybrid_Android"; readonly HYBRID_IOS: "Hybrid_iOS"; readonly PWA_ANDROID: "PWA_Android"; readonly PWA_IOS: "PWA_iOS"; readonly WEB_MOBILE_IOS: "Web_Mobile_iOS"; readonly WEB_MOBILE_ANDROID: "Web_Mobile_Android"; readonly WEB_DESKTOP: "Web_Desktop"; }
interface IObservable<T extends [...any]> {
  subscribe(fn: Observer<T>): () => void;
  unsubscribe(fn: Observer<T>): void;
  unsubscribeAll(): void;
  emit(...args: T): void;
}
type Observer<T extends [...any]> = {
  (...args: T): void;
  comparator?: (...args: T) => boolean;
};
type Config = {
  httpClient: HttpClient;
  idleTimeout?: number;
  sendDelay?: number;
};
class HttpClient implements HttpInstance {
constructor(config?: HttpRequestConfig)
protected readonly instance: Axios
public defaults: HttpDefaults
/**
   * Метод для регистрации интерцептора на стадии Request
   * @param {any} onFulfilled - функция обработки успешного результата
   * @param {any} onRejected - функция обработки ошибки
   * @returns {InterceptorIdRequest} - числовой id интерсептора
   */
public registerRequestInterceptor({
    onFulfilled,
    onRejected,
  }: InterceptorOptions<HttpInternalRequestConfig>): InterceptorIdRequest
/**
   * Метод для регистрации интерцептора на стадии Response
   * @param {any} onFulfilled - функция обработки успешного результата
   * @param {any} onRejected -  функция обработки ошибки
   * @returns {InterceptorIdResponse} - числовой id интерсептора
   */
public registerResponseInterceptor({
    onFulfilled,
    onRejected,
  }: InterceptorOptions<HttpResponse>): InterceptorIdResponse
/**
   * Метод для удаления Request интерцептора из цепочки обработчиков по id
   * @param {InterceptorIdRequest} interceptorId
   */
public unregisterRequestInterceptor(interceptorId: InterceptorIdRequest): void
/**
   * Метод для удаления Response интерцептора из цепочки обработчиков по id
   * @param {InterceptorIdRequest} interceptorId
   */
public unregisterResponseInterceptor(interceptorId: InterceptorIdResponse): void
/**
   * Метод для удаления всех интерцепторов
   */
public unregisterAllInterceptors(): void
/**
   * Метод позволяет создать валидный uri исходя из переданных в config параметров (url, params и тд)
   * @param {HttpRequestConfig} config
   * @returns {string}
   */
getUri(config?: HttpRequestConfig): string
request<T = any, R = HttpResponse<T>, D = any>(config: HttpRequestConfig<D>): Promise<R>
options<T = any, R = HttpResponse<T>, D = any>(url: string, config?: HttpRequestConfig<D>): Promise<R>
get<T = any, R = HttpResponse<T>, D = any>(url: string, config?: HttpRequestConfig<D>): Promise<R>
head<T = any, R = HttpResponse<T>, D = any>(url: string, config?: HttpRequestConfig<D>): Promise<R>
patch<T = any, R = HttpResponse<T>, D = any>(url: string, data?: D, config?: HttpRequestConfig<D>): Promise<R>
post<T = any, R = HttpResponse<T>, D = any>(url: string, data?: D, config?: HttpRequestConfig<D>): Promise<R>
put<T = any, R = HttpResponse<T>, D = any>(url: string, data?: D, config?: HttpRequestConfig<D>): Promise<R>
delete<T = any, R = HttpResponse<T>, D = any>(url: string, config?: HttpRequestConfig<D>): Promise<R>
patchForm<T = any, R = HttpResponse<T>, D = any>(url: string, data: D | undefined, config: HttpRequestConfig<D> | undefined): Promise<R>
postForm<T = any, R = HttpResponse<T>, D = any>(url: string, data: D | undefined, config: HttpRequestConfig<D> | undefined): Promise<R>
putForm<T = any, R = HttpResponse<T>, D = any>(url: string, data: D | undefined, config: HttpRequestConfig<D> | undefined): Promise<R>
}
interface HttpInstance extends Omit<Axios, 'interceptors'> {
  registerRequestInterceptor: UseInterceptor<HttpInternalRequestConfig>;
  registerResponseInterceptor: UseInterceptor<HttpResponse>;
}
interface UseInterceptor<V> {
  (options: InterceptorOptions<V>): number;
}
type InterceptorOptions<V> = { onFulfilled?: FulfilledCallback<V>; onRejected?: RejectedCallback };
interface FulfilledCallback<T> {
  (value: T): T | Promise<T>;
}
interface RejectedCallback<E = any, R = any> {
  (error: E): R;
}
type HttpInternalRequestConfig<D = any> = import('axios').InternalAxiosRequestConfig<D>;
type HttpResponse<T = any, D = any> = import('axios').AxiosResponse<T, D>;
type HttpDefaults = import('axios').AxiosDefaults;
type HttpRequestConfig<D = any> = import('axios').AxiosRequestConfig<D>;
type InterceptorIdRequest = InterceptorId<'request'>;
type InterceptorId<T extends keyof Interceptors> = ReturnType<Interceptors[T]['use']>;
type Interceptors = Axios['interceptors'];
type InterceptorIdResponse = InterceptorId<'response'>;
type Ris = number;
type Separator = '_';
type Subo = string;
type MarkName = string;
const techMetrics: TechMetricsService
const METRIC_TYPE: { readonly TIMER: "TIMER"; readonly GAUGE: "GAUGE"; readonly OTHER: "OTHER"; }
/**
 * `silent` - режим работы "в фоне", то есть метрики добвляются в стек для хранения, но не отправляются на сервер.
 * Инициализация инстанса сервиса производится именно в `silent` режиме.
 *
 * `active`- режим работы при котором метрики агрегируются и отправляются на сервер через `n` секунд (по умолчанию `n = 15`)
 * после добавления новой метрики в момент простоя браузера (если поддерживается). При переключении на режим ` active ` производится первоначальная
 * форсированная отправка накопленных метрик без дополнительных задержек.
 *
 * `off` - режим в которым не производится сбор и отправка метрик. При переключении в данный режим производятся все
 * необходимые приготовления для остановки работы сервиса (`cancelIdleCallback`, `clearTimeout` и тд)
 * @type {{silent: "silent", active: "active", off: "off"}}
 */
const WORK_MODE: { readonly SILENT: "silent"; readonly ACTIVE: "active"; readonly OFF: "off"; }
const useMarkEnd: (metric: Omit<TimerMetric, 'value'>, id: MarkId, startId?: MarkId) => void
const useMarkStartOnceBeforeRender: (id: MarkId) => void
export type TimerMetric = {
  type: typeof METRIC_TYPE.TIMER;
  value: number;
} & BasicMetric;
export type Metric = TimerMetric | GaugeMetric | OtherMetric;
export type GaugeMetric = {
  type: typeof METRIC_TYPE.GAUGE;
  value: number;
} & BasicMetric;
export type OtherMetric = {
  type: typeof METRIC_TYPE.OTHER;
  value: { [key: string]: number };
} & BasicMetric;
export type MarkId = `${Ris}${Separator}${Subo}${Separator}${MarkName}`;
export type WorkMode = (typeof WORK_MODE)[keyof typeof WORK_MODE];
}
declare module "mf_1488_core/Fingerprint" {
const container: ServiceContainer<ServiceContainerDescriptor>
interface ServiceContainer<Descriptor extends ServiceContainerDescriptor = ServiceContainerDescriptor> {
  /**
   * Метод для получения конструктора сервиса по его токену
   * */
  getClass<Token extends ServiceToken<Descriptor>>(token: Token): ConstructorType<Descriptor[Token]>;

  /**
   * Метод для получения созданного экземпляра сервиса по его токену
   * */
  getService<Token extends ServiceToken<Descriptor>>(token: Token): ServiceInstance<Token, Descriptor>;
}
interface ServiceContainerDescriptor extends ServiceContainerCore {}
type ServiceContainerCore = {
  HttpClient: typeof HttpClient;
  Analytics: typeof AnalyticsService;
  History: typeof Router<Record<string, any>, RouterHistory<Record<string, any>>>;
  WebView: typeof WebViewAdapter;
  AdminFeatureToggleService: typeof FeatureToggleService;
  CoreSettings: typeof CoreSettingsService;
  Healthchecks: typeof HealthchecksService;
  SettingsDataService: typeof SettingsDataService<CoreSetting | HealthcheckSetting>;
  EventBus: typeof EventBus<MappedType<EventBusCommonEvents>>;
  ToastManager: ToastManager<ToastData>;
  HcmsService: typeof HcmsService;
  PortfolioActive: typeof PortfolioActive;
  PortfolioArchive: typeof PortfolioArchive;
  PortfolioCurrencies: typeof PortfolioCurrencies;
  UserService: typeof UserService;
  LayoutService: typeof LayoutService;
  ModalsService: typeof ModalsService;
  Manifest: typeof Manifest;
  MFLoader: typeof MFLoader;
  ThemeService: typeof ThemeService;
  FingerprintScript: typeof FingerprintOld;
  TechMetricsService: typeof TechMetricsService;
  NavBarService: typeof NavBarService;
  UserSegmentService: typeof UserSegmentService;
  FallbacksService: typeof FallbacksService;
  NativeSettingsService: typeof NativeSettingsService;
  SSEConnector: typeof SSEConnector;
};
class HttpClient implements HttpInstance {
constructor(config?: HttpRequestConfig)
protected readonly instance: Axios
public defaults: HttpDefaults
/**
   * Метод для регистрации интерцептора на стадии Request
   * @param {any} onFulfilled - функция обработки успешного результата
   * @param {any} onRejected - функция обработки ошибки
   * @returns {InterceptorIdRequest} - числовой id интерсептора
   */
public registerRequestInterceptor({
    onFulfilled,
    onRejected,
  }: InterceptorOptions<HttpInternalRequestConfig>): InterceptorIdRequest
/**
   * Метод для регистрации интерцептора на стадии Response
   * @param {any} onFulfilled - функция обработки успешного результата
   * @param {any} onRejected -  функция обработки ошибки
   * @returns {InterceptorIdResponse} - числовой id интерсептора
   */
public registerResponseInterceptor({
    onFulfilled,
    onRejected,
  }: InterceptorOptions<HttpResponse>): InterceptorIdResponse
/**
   * Метод для удаления Request интерцептора из цепочки обработчиков по id
   * @param {InterceptorIdRequest} interceptorId
   */
public unregisterRequestInterceptor(interceptorId: InterceptorIdRequest): void
/**
   * Метод для удаления Response интерцептора из цепочки обработчиков по id
   * @param {InterceptorIdRequest} interceptorId
   */
public unregisterResponseInterceptor(interceptorId: InterceptorIdResponse): void
/**
   * Метод для удаления всех интерцепторов
   */
public unregisterAllInterceptors(): void
/**
   * Метод позволяет создать валидный uri исходя из переданных в config параметров (url, params и тд)
   * @param {HttpRequestConfig} config
   * @returns {string}
   */
getUri(config?: HttpRequestConfig): string
request<T = any, R = HttpResponse<T>, D = any>(config: HttpRequestConfig<D>): Promise<R>
options<T = any, R = HttpResponse<T>, D = any>(url: string, config?: HttpRequestConfig<D>): Promise<R>
get<T = any, R = HttpResponse<T>, D = any>(url: string, config?: HttpRequestConfig<D>): Promise<R>
head<T = any, R = HttpResponse<T>, D = any>(url: string, config?: HttpRequestConfig<D>): Promise<R>
patch<T = any, R = HttpResponse<T>, D = any>(url: string, data?: D, config?: HttpRequestConfig<D>): Promise<R>
post<T = any, R = HttpResponse<T>, D = any>(url: string, data?: D, config?: HttpRequestConfig<D>): Promise<R>
put<T = any, R = HttpResponse<T>, D = any>(url: string, data?: D, config?: HttpRequestConfig<D>): Promise<R>
delete<T = any, R = HttpResponse<T>, D = any>(url: string, config?: HttpRequestConfig<D>): Promise<R>
patchForm<T = any, R = HttpResponse<T>, D = any>(url: string, data: D | undefined, config: HttpRequestConfig<D> | undefined): Promise<R>
postForm<T = any, R = HttpResponse<T>, D = any>(url: string, data: D | undefined, config: HttpRequestConfig<D> | undefined): Promise<R>
putForm<T = any, R = HttpResponse<T>, D = any>(url: string, data: D | undefined, config: HttpRequestConfig<D> | undefined): Promise<R>
}
interface HttpInstance extends Omit<Axios, 'interceptors'> {
  registerRequestInterceptor: UseInterceptor<HttpInternalRequestConfig>;
  registerResponseInterceptor: UseInterceptor<HttpResponse>;
}
interface UseInterceptor<V> {
  (options: InterceptorOptions<V>): number;
}
type InterceptorOptions<V> = { onFulfilled?: FulfilledCallback<V>; onRejected?: RejectedCallback };
interface FulfilledCallback<T> {
  (value: T): T | Promise<T>;
}
interface RejectedCallback<E = any, R = any> {
  (error: E): R;
}
type HttpInternalRequestConfig<D = any> = import('axios').InternalAxiosRequestConfig<D>;
type HttpResponse<T = any, D = any> = import('axios').AxiosResponse<T, D>;
type HttpDefaults = import('axios').AxiosDefaults;
type HttpRequestConfig<D = any> = import('axios').AxiosRequestConfig<D>;
type InterceptorIdRequest = InterceptorId<'request'>;
type InterceptorId<T extends keyof Interceptors> = ReturnType<Interceptors[T]['use']>;
type Interceptors = Axios['interceptors'];
type InterceptorIdResponse = InterceptorId<'response'>;
class AnalyticsService {
constructor(analytics: Analytics[])
private analytics: Analytics[]
/** Публичный метод для получения экземпляра определенной метрики */
public getTarget<T extends TargetServices>(service: T): SelectedService<T> | null
/** Публичный метод для отправки события во все инициализированные экземпляры метрик, по согласованному контракту */
public send(action: AnalyticsAction): void
}
interface Analytics {
  /**
   * Метод для отправки события в аналитику
   */
  send(action: AnalyticsAction): void;
}
type AnalyticsAction = {
  /** Обязательные поля для отправки события */
  target: string;
  stream: string;
  product: string;
  /** Нужно только для метода userParams модуля ym */
  parameter?: {
    name: string;
    value: string;
  };
  /** Любые необходимые данные для захвата события */
} & Record<string, unknown>;
/** Список ключей подключаемых метрик */
enum TargetServices {
  YM = 'YM',
}
/** Генерация динамически возвращаемого типа для метода `getTarget` */
type SelectedService<S extends TargetServices> = S extends TargetServices ? YMService<S> : never;
type YMService<S extends TargetServices> = S extends TargetServices.YM ? typeof yandexMetrics : never;
const yandexMetrics: YandexMetrics
class YandexMetrics implements Analytics {
constructor(counterId: number)
public readonly counterId: number
public hit<CTX = unknown>(url: string, options?: ym.HitOptions<CTX>): void
public userParams({ stream, product, parameter }: AnalyticsAction): void
public reachGoal({ target: targetName, stream, product, ...restData }: AnalyticsAction): void
public send(action: AnalyticsAction): void
}
class Router<S, H extends RouterHistory<S>> implements RouterHistory<S> {
constructor(private subject$: IObservable<[void]>, private history: H)
private activeKeyForPop: string | null | undefined
location: Location<S>
stack: Stack<S>
get prevLocation(): null | Location<S>
get nextLocation(): null | Location<S>
get length(): number
get action(): Action
go: (delta: number) => void
goForward: () => void
goBack: () => void
createHref: (location: LocationDescriptorObject<S>) => string
block: (prompt?: string | boolean | ListenerFunction<string | false | void, S> | undefined) => UnregisterCallback
listen: (listener: ListenerFunction<void, S>) => UnregisterCallback
push: (path: LocationDescriptor<S> | URL, state?: unknown) => void
replace: (path: LocationDescriptor<S> | URL, state?: unknown) => void
}
interface RouterHistory<S = LocationState> {
  length: number;
  action: Action;
  replace(path: string | LocationDescriptor<S> | URL, state?: unknown): void;
  push(path: string | LocationDescriptor<S> | URL, state?: unknown): void;
  go(delta: number): void;
  goBack(): void;
  goForward(): void;
  listen(listener: ListenerFunction<void, S>): UnregisterCallback;
  block(prompt?: boolean | string | ListenerFunction<string | false | void, S>): UnregisterCallback;
  createHref(location: LocationDescriptorObject<S>): string;
  location: Location<S>;
}
type LocationState = { [k: string]: any };
type Action = 'PUSH' | 'POP' | 'REPLACE';
type LocationDescriptor<S = LocationState> = string | LocationDescriptorObject<S>;
interface LocationDescriptorObject<S = LocationState> {
  pathname?: string;
  search?: string;
  state?: S;
  hash?: string;
  key?: string;
}
type ListenerFunction<R = void, S = LocationState> = (location: Location<S>, action: Action) => R;
interface Location<S = LocationState> {
  pathname: string;
  search: string;
  hash: string;
  key?: string;
  state: S;
}
type UnregisterCallback = () => void;
type Stack<S> = Array<Location<S>>;
interface IObservable<T extends [...any]> {
  subscribe(fn: Observer<T>): () => void;
  unsubscribe(fn: Observer<T>): void;
  unsubscribeAll(): void;
  emit(...args: T): void;
}
type Observer<T extends [...any]> = {
  (...args: T): void;
  comparator?: (...args: T) => boolean;
};
class WebViewAdapter {
constructor(private _platforms?: any)
private subscriptionsMap: Map<string, Set<Subscription<any>>>
private currentPlatform: any
private pageStateHandlerWasSent: boolean
/**
   * Функция слушатель события MessageEvent<{ type: string; data: T, platform: 'ios_h' }>.
   * Событие обязательно должно иметь type - по нему производится подписка, и поле data, которое может быть
   * типизировано пользователем через Generic
   * @param {WebViewEvent} event - прослушиваемое событие
   * @private
   */
private listener(event: WebViewEvent): void
/**
   * Вспомогательный метод, который при регистрации подписки на событие создает функцию возвращающую ошибку по таймауту.
   * В случае подписки с callback возвращается ошибка new Error, в случае подписки без callback - Promise.reject.
   * После возникновения ошибки по таймауту подписка удаляется из subscriptionsMap.
   * @param {string} type - тип события
   * @param {Subscription} subscription - объект подписки
   * @return {number} - timeoutId функции setTimeout
   * @private
   */
private registerEventTimeout(type: string, subscription: Subscription): number | undefined
/**
   * Метод для отправки сообщения от ИБ к WebView.
   * Перед отправкой переданные данные(data) будут преобразованы в JSON с помощью JSON.stringify.
   * @param {string} key - название хэндлера
   * @param data - данные для отправки.
   */
send(key: string, data?: any): void
/**
   * Метод подписки на события от WebView.
   * Событие должно иметь вид {type: string; data: T}. Параметр data можно типизировать через Generic.
   *
   * Подписка осуществляется по type. Можно передать строку для подписки на одно событие
   * или массив строк для подписки на несколько событий.
   * @param props
   * @property {object} props
   * @property {string | string[]} props.types - типы события или тип события
   * @property {WebViewPlatform | WebViewPlatform[] | undefined} props.platforms - параметр позволяющий задать платформу или набор платформ для которых будет осуществлена подписка. Если = undefined, то все платформы считаются разрешенными.
   * @property {boolean | undefined} props.isOnce - частота прослушивания события. Если передан callback, то можно указать прослушивается событие единожды при isOnce=true(default) или будет прослушиваться постоянно при isOnce=false. Если callback не передан, то будет возвращаться Promise, и isOnce будет автоматически = true.
   * @property {number | undefined} props.timeout - таймаут в мс, по истечению которого, если не будет получено событие, вернется ошибка. В случае подписки с callback возвращается ошибка new Error, в случае подписки без callback - Promise.reject.
   * @property {(data: T) => void} props.callback - callback функция, которая будет вызвана при получении события типа type.
   * @return {[(() => void), Promise<T>]} - возвращается кортеж из функции unsubscribe и Promise<T> (если не был передан callback) или undefined (если был передан callback). Promise разрешится при получении события или будет отклонен по истечении timeout (если передан)
   */
subscribe<T>(props: SubscribeWithoutCallback): [() => void, Promise<T> | undefined]
/**
   * Метод подписки на события от WebView.
   * Событие должно иметь вид {type: string; data: T}. Параметр data можно типизировать через Generic.
   *
   * Подписка осуществляется по type. Можно передать строку для подписки на одно событие
   * или массив строк для подписки на несколько событий.
   *
   * @param props
   * @property {object} props
   * @property {string | string[]} props.types - типы события или тип события
   * @property {WebViewPlatform | WebViewPlatform[] | undefined} props.platforms - параметр позволяющий задать платформу или набор платформ для которых будет осуществлена подписка. Если = undefined, то все платформы считаются разрешенными.
   * @property {boolean | undefined} props.isOnce - частота прослушивания события. Если передан callback, то можно указать прослушивается событие единожды при isOnce=true(default) или будет прослушиваться постоянно при isOnce=false. Если callback не передан, то будет возвращаться Promise, и isOnce будет автоматически = true.
   * @property {number | undefined} props.timeout - таймаут в мс, по истечению которого, если не будет получено событие, вернется ошибка. В случае подписки с callback возвращается ошибка new Error, в случае подписки без callback - Promise.reject.
   * @property {(data: T) => void} props.callback - callback функция, которая будет вызвана при получении события типа type.
   * @return {[(() => void), undefined]} - возвращается кортеж из функции unsubscribe и Promise<T> (если не был передан callback) или undefined (если был передан callback). Promise разрешится при получении события или будет отклонен по истечении timeout (если передан)
   */
subscribe<T>(props: SubscribeWithCallback<T>): [() => void, undefined]
/**
   * Метод подписки на события от WebView.
   * Событие должно иметь вид {type: string; data: T}. Параметр data можно типизировать через Generic.
   *
   * Подписка осуществляется по type. Можно передать строку для подписки на одно событие
   * или массив строк для подписки на несколько событий.
   *
   * В случае передачи callback, возвращается кортеж из функции отписки от прослушивания событий unsubscribe и undefined.
   *
   * Если callback не передан, то метод возвращает кортеж из функции unsubscribe и Promise<T>. Promise разрешится при
   * получении события или будет отклонен по истечении timeout (если передан). В случае работы с промисами, isOnce всегда считается равным true.
   * @param props
   * @property {object} props
   * @property {string | string[]} props.types - типы события или тип события
   * @property {WebViewPlatform | WebViewPlatform[] | undefined} props.platforms - параметр позволяющий задать платформу или набор платформ для которых будет осуществлена подписка. Если = undefined, то все платформы считаются разрешенными.
   * @property {boolean | undefined} props.isOnce - частота прослушивания события. Если передан callback, то можно указать прослушивается событие единожды при isOnce=true(default) или будет прослушиваться постоянно при isOnce=false. Если callback не передан, то будет возвращаться Promise, и isOnce будет автоматически = true.
   * @property {number | undefined} props.timeout - таймаут в мс, по истечению которого, если не будет получено событие, вернется ошибка. В случае подписки с callback возвращается ошибка new Error, в случае подписки без callback - Promise.reject.
   * @property {(data: T) => void} props.callback - callback функция, которая будет вызвана при получении события типа type.
   * @return {[(() => void), any]} - возвращается кортеж из функции unsubscribe и Promise<T> (если не был передан callback) или undefined (если был передан callback). Promise разрешится при получении события или будет отклонен по истечении timeout (если передан)
   */
subscribe<T>(props: any): [() => void, any]
/**
   * Метод отписки от прослушивания событий.
   * @param {string[]} types - типы событий
   * @param {string} id - уникальный идентификатор подписки
   */
private unsubscribe({ types, id }: { types: string[]; id: string }): void
/**
   * Поддерживаемые платформы
   * @returns {{readonly HYBRID_IOS: "HYBRID_IOS", readonly HYBRID_ANDROID: "HYBRID_ANDROID", readonly LUNA_ANDROID: "LUNA_ANDROID", readonly LUNA_IOS: "LUNA_IOS", readonly AURORA: "AURORA"}}
   */
get platforms(): { readonly LUNA_IOS: "LUNA_IOS"; readonly LUNA_ANDROID: "LUNA_ANDROID"; readonly HYBRID_ANDROID: "HYBRID_ANDROID"; readonly HYBRID_IOS: "HYBRID_IOS"; readonly AURORA: "AURORA"; }
/**
   * Метод позволяет получить текущую платформу
   * @returns {"LUNA_IOS" | "HYBRID_IOS" | "HYBRID_ANDROID" | "LUNA_ANDROID" | "AURORA"}
   */
getCurrentPlatform(): any
pageStateHandler(source: 'LIGHT' | 'MAIN' | 'CHILD'): void
}
type WebViewPlatform = ValueOf<typeof WEB_VIEW_PLATFORMS>;
const WEB_VIEW_PLATFORMS: { readonly LUNA_IOS: "LUNA_IOS"; readonly LUNA_ANDROID: "LUNA_ANDROID"; readonly HYBRID_ANDROID: "HYBRID_ANDROID"; readonly HYBRID_IOS: "HYBRID_IOS"; readonly AURORA: "AURORA"; }
type WebViewEvent<T = any> = MessageEvent<{ type: string; data: T }>;
type Subscription<T = any> = {
  id: string;
  promise?: {
    resolve: PromiseResolve;
    reject: PromiseReject;
  };
  isOnce: boolean;
  timeout?: number;
  timeoutId?: number;
  callback?: (data: T) => void;
};
type PromiseResolve = <T>(value: T | PromiseLike<T>) => void;
type PromiseReject = (reason?: any) => void;
type SubscribeWithoutCallback = {
  types: string | string[];
  platforms?: WebViewPlatform | WebViewPlatform[];
  isOnce?: boolean;
  timeout?: number;
};
type SubscribeWithCallback<T> = SubscribeWithoutCallback & {
  callback: (data: T) => void;
};
class FeatureToggleService<T extends string = string> extends WebStorageCacheSingle<boolean> {
constructor(private featureList: Feature<T>[], storage: Storage)
private localMap: Map<string, Feature<T>>
get(featureName: T): boolean
get list(): Feature<T>[]
get defaultMap(): Map<string, Feature<T>>
toggle(featureName: T): void
}
class WebStorageCacheSingle<V = unknown> extends ObservableMap<string, V> implements Cache {
constructor(private name: string, private storage: WebStorage)
private subscriberOnStorage: (event: StorageEvent) => void
private recoverStorage(): void
private onChange: (event: ObservableMapEvent) => void
}
class ObservableMap<K = any, V = any> extends Map<K, V> {
constructor(entries?: [K, V][] | null)
private subject: IObservable<[ObservableMapEvent<K, V>]>
private readonly updateEventInstance: UpdateEventInstance<any, any>
createEvent(type: ObservableMapEvent['type'], key?: K, value?: V): DefaultEvent<K, V>
set(key: K, value: V): this
delete(key: K): false | boolean
clear(): undefined
toJSON(): [K, V][]
toString(): string
fromString(data: string): void | undefined
private merge(newMap: Map<K, V>): void
subscribe(fn: EventFunction<K, V>, deps?: K[]): () => void
unsubscribe(fn: (event: ObservableMapEvent<K, V>) => void): void
track(fn: EventFunction<K, V>): { get: (name: K) => V | undefined; unsubscribe: () => void; reset: () => void; }
}
class UpdateEventInstance<K extends string = any, V = any> {
constructor(private subject: IObservable<any[]>)
private valuesStack: Partial<Record<K, V>>
readonly debounce: (this: UpdateEventInstance<any, any>) => void
private createCallback(): (this: UpdateEventInstance) => void
private createEvent(): UpdateEvent
private addValue(key: K, value: V): void
send(key: K, value: V): void
}
type UpdateEvent<V extends Record<string, any> = Record<string, any>> = {
  type: 'update';
  values: V;
};
type ObservableMapEvent<K = any, V = any> = DefaultEvent<K, V> | UpdateEvent;
type DefaultEvent<K = any, V = any> = SetEvent<K, V> | DeleteEvent<K, V> | ClearEvent<K>;
type SetEvent<K, V> = {
  key: K;
  type: 'set';
  oldValue: V | undefined;
  value: V;
};
type DeleteEvent<K, V> = {
  key: K;
  type: 'delete';
  oldValue: V | undefined;
};
type ClearEvent<K> = {
  keys: Set<K>;
  type: 'clear';
};
type EventFunction<K, V> = {
  (event: ObservableMapEvent<K, V>): void;
  comparator?: (event: ObservableMapEvent<K, V>) => boolean;
};
interface Cache<K extends string | number = string, V = unknown> {
  get(key: K): V | undefined;
  set(key: K, value: V, ...args: [...any]): this;
  has(key: K): boolean;
  delete(key: K): void;
  forEach(cb: (value: V, key: K) => void): void;
  clear(): void;
  readonly size: number;
}
type WebStorage = KnownKeys<Storage>;
type KnownKeys<T> = {
  [K in keyof T as string extends K ? never : number extends K ? never : K]: T[K];
};
type Feature<T = string> = {
  name: T;
  active: boolean;
  description?: string;
};
class CoreSettingsService<V extends CoreSetting = CoreSetting> extends SettingsBase<V> {
constructor(storageKey: string)
serviceName: string
static instance: CoreSettingsService<string>
static getInstance(storageKey: string): CoreSettingsService<string>
filter(groupName: string): boolean
}
type CoreSetting = string;
class SettingsBase<V extends string> extends ObservableMap<string, Record<string, V>> {
constructor(private _storageKey: string)
get storageKey(): string
mergeCachedSettings(settings: Settings<V>): void
getSettingFromLocalStorage(groupName: string, settingName: string): V
setSettingToLocalStorage(groupName: string, settingName: string, value: V): void
removeSettingFromLocalStorage(groupName: string, settingName: string): void
getAllCachedSettings(): [string, Record<string, V>][]
get(groupName: string): { [x: string]: V; } & { [key: string]: V; }
}
type Settings<V extends string> = {
  [key: string]: {
    [key: string]: V;
  };
};
class HealthchecksService<V extends HealthcheckSetting = HealthcheckSetting> extends SettingsBase<V> {
constructor(storageKey: string)
serviceName: string
static instance: HealthchecksService<HealthcheckSetting>
static getInstance(storageKey: string): HealthchecksService<HealthcheckSetting>
filter(groupName: string): boolean
}
type HealthcheckSetting = (typeof ACCESS_MODES)[keyof typeof ACCESS_MODES];
const ACCESS_MODES: { readonly msa: "msa"; readonly legacy: "legacy"; readonly hidden: "hidden"; readonly disabled: "disabled"; }
class SettingsDataService<V extends string> {
constructor(private services: SettingsService<V>[], private httpClient: HttpClient)
distributeData(data: Settings<V>): void
/**
   * Метод позволяющий запросить группу(ы) настроек.
   * При передаче пустого массива групп настроек выполняется запрос всех существующих групп, привязанных к роли
   *
   * В неавторизованной зоне возможно выполнение только GET-запроса, в авторизованной - GET и POST.
   * Для запроса большого количества настроек рекомендуется использовать POST-запрос, т.к. при отправке GET-запроса есть вероятность получить
   * ошибку о превышении лимита на размер заголовков/тела запроса.
   *
   */
 requestSettings(groups: string[], method?: MethodValues, params?: RequestParams): Promise<void>
/**
   * @deprecated
   * */
getAllSettingsAndHealthchecksFromServices(): {}
}
interface SettingsService<V extends string> extends SettingsBase<V> {
  serviceName: string;
  filter(groupName: string): boolean;
  mergeCachedSettings(settings: Settings<V>): void;
}
type MethodValues = Method[keyof Method];
type Method = typeof METHOD;
const METHOD: { readonly GET: "GET"; readonly POST: "POST"; }
type RequestParams = {
  clientId?: string;
  roles?: string[];
  shouldSetTimeout?: boolean;
  segment?: number;
};
class EventBus<Events extends EventsObjectType> {
constructor()
static getCommonInstance(): EventBus<MappedType<EventBusCommonEvents>>
private static getEventName<E extends string | number | symbol>(event: E): string | string[]
/** Event listener func.
   * Нужна, чтобы достать имя события из контекста import('eventemitter2').EventEmitter2, ВАЖНА для подписки событий по маске
   */
private static getListener<C extends CallbackFunction>(cb: C): (this: import('eventemitter2').Listener, payload: EventFunctionPayload<C>) => void
private static commonInstance: EventBus<MappedType<EventBusCommonEvents>>
private readonly $emitter: import('eventemitter2').EventEmitter2
get emitter(): import('eventemitter2').EventEmitter2
off<E extends WithMask<keyof Events>>(event: E, cb: EventBusListener<Events, E>): void
on<E extends WithMask<keyof Events>>(event: E, cb: EventBusListener<Events, E>): () => import('eventemitter2').EventEmitter2
emit<E extends keyof Events>(event: E, payload: EventBusListenerPayload<Events, E>): boolean
}
type EventsObjectType = Record<string, CallbackFunction>;
type CallbackFunction<T = any> = (payload: T, event?: import('eventemitter2').event | import('eventemitter2').eventNS) => void;
type EventFunctionPayload<C extends CallbackFunction> = C extends (payload: infer P) => void ? P : never;
interface EventBusCommonEvents {
  'async.PORTFOLIO_UPDATE': (payload: boolean) => void;
  'is-user-logged-event': (isUserLogged: boolean) => void;
}
type WithMask<EventName extends number | string | symbol> = EventName extends string
  ? EventName extends `${infer ModuleName}.${infer EventName}`
    ? `${ModuleName}.${EventName}` | `${ModuleName}.*`
    : EventName & string
  : never;
type EventBusListener<Events extends EventsObjectType, Event extends string> =
  IsMask<Event> extends true
    ? (payload: CheckEventMaskPayload<Events, Event>, event?: import('eventemitter2').event | import('eventemitter2').eventNS) => void
    : Event extends Keys<Events>
      ? Events[Event]
      : CallbackFunction;
type IsMask<T extends string> = T extends `${string}*${string}` ? (T extends `*${string}` ? never : true) : false;
type Keys<Events extends EventsObjectType> = keyof Events;
type CheckEventMaskPayload<
  Events extends EventsObjectType,
  Event extends string,
  K extends Keys<Events> = Keys<Events>,
> = K extends Template<Event> ? (MaskMatch<K, Event> extends true ? EventBusListenerPayload<Events, K> : never) : never;
type Template<T, P extends string = '*'> = T extends `${infer A}${P}${infer B}${P}${infer C}`
  ? `${A}${string}${B}${string}${C}`
  : T extends `${infer A}${P}${infer B}`
    ? `${A}${string}${B}`
    : T;
type MaskMatch<T, M> = IsMultiMask<M> extends true ? true : SegmentCount<T> extends SegmentCount<M> ? true : false;
type IsMultiMask<T> = T extends `${string}**` ? true : false;
type SegmentCount<T> = T extends `${string}.${string}.${string}` ? 3 : T extends `${string}.${string}` ? 2 : 1;
type EventBusListenerPayload<Events extends EventsObjectType, E extends Keys<Events>> = EventFunctionPayload<
  Events[E]
>;
interface ToastManager<P> {
  create(data: P): ToastId;

  update(id: ToastId, data: Partial<P>): void;

  delete(id: ToastId): boolean;

  clear(): void;

  isActive(id: ToastId): boolean;
}
type ToastId = number;
type ToastData = {
  /** Основной текст */
  title?: import('react').ReactNode;
  /**
   * Тип отображения тоста
   * @default brand
   * */
  type?: 'brand' | 'success' | 'info' | 'warning' | 'critical' | 'draft';
  /** Доп описание под текстом */
  description?: import('react').ReactNode;
  button?: {
    /** Текст кнопки */
    text: string;
  };
  /** Иконка слева */
  icon?: import('react').ReactNode;
  /** Показать кнопку для возможности закрытия тоста пользователем */
  withCloseButton?: boolean;
  /** Функция, отрабатывает при нажатии на кнопку */
  onClickButton?: () => void;
  /** Функция, отрабатывает при закрытии тоста */
  onClose?: () => void;
  /**
   * Автозакрытие тоста по таймауту
   * */
  closeTimeout?: number;
};
class HcmsService implements IHcmsService {
constructor({ httpInstance, persistStorageKey, queryClientConfig }: ConstructorProps)
private readonly http: HttpClient
private readonly queryClient: import('react-query').QueryClient
private readonly persistStorageKey: string | undefined
private readonly relativePathRegex: RegExp
private readonly idKey: string
public readonly hcmsUrl: string
private createHCMSUrl(project: string, model: string, itemId?: string): string
private replaceHCMSHostTemplate(link: string): string
private changeRelativePaths<Data>(data: Data): Data
private fetchHCMSContent<Content>(project: string, model: string, itemId?: string): Promise<Content>
private getKey(project: string, model: string, itemId?: string): string[] | undefined
dehydrateQueryClient(): void
 getContent<Content = any, Error = any>({
    project,
    model,
    itemId,
    cacheOptions,
  }: GetContentProps<Content, Error>): Promise<Content>
resetContent({ project, model, itemId, filters, options }: ResetContentProps): Promise<void>
removeContent({ project, model, itemId, filters }: ResetContentProps): void
}
interface IHcmsService {
  getContent: <Content, Error>(props: GetContentProps<Content, Error>) => Promise<Content>;
  dehydrateQueryClient: () => void;
  resetContent(props: ResetContentProps): Promise<void>;
  removeContent(props: RemoveContentProps): void;
}
type GetContentProps<Content, Error> = KeyProps & {
  cacheOptions?: import('react-query').FetchQueryOptions<Content, Error, Content>;
};
type KeyProps = {
  project: string;
  model: string;
  itemId?: string;
};
type ResetContentProps = KeyProps & {
  filters?: import('react-query/types/core/utils').QueryFilters;
  options?: import('react-query/types/core/types').ResetOptions;
};
type RemoveContentProps = KeyProps & {
  filters?: import('react-query/types/core/utils').QueryFilters;
};
type ConstructorProps = {
  httpInstance: HttpClient;
  queryClientConfig?: QueryClientConfig;
  persistStorageKey?: string;
};
type QueryClientConfig = {
  queryCache?: import('react-query/types/core/queryCache').QueryCache;
  mutationCache?: import('react-query/types/core/mutationCache').MutationCache;
  defaultOptions?: import('react-query/types/core/types').DefaultOptions;
};
class PortfolioActive implements PortfolioAdapter {
constructor(private activeService: PortfolioActiveApiService, private cacheService: PortfolioCacheWithState)
public subscribe: (fn: Observer<[PortfolioCacheWithStateStruct]>, options?: MethodOptions | undefined) => () => void
public allowedRefetchTypes: readonly ["INVEST_CONTRACT"]
public get<K extends PortfolioActiveProductType[]>(productTypes: K, options?: MethodOptions): Promise<Result<PortfolioActiveStruct, (typeof ProductKeyMapByType)[K[number]][]> & PortfolioState>
/**
   * EXPERIMENTAL
   * @param {K} productTypes
   */
public refetch<K extends typeof this.allowedRefetchTypes>(productTypes: K): void
}
interface PortfolioAdapter {
  get(...args: unknown[]): Promise<unknown>;
  subscribe: (fn: Observer<[unknown]>) => () => void;
}
class PortfolioActiveApiService implements PortfolioService<PortfolioActiveStruct> {
constructor(private coreSettings: CoreSettingsService)
private getPortfolioActive(requestProductTypes: PortfolioActiveProductType[]): PortfolioActiveResponseDTO
private filterResponse(types: PortfolioActiveProductType[], data: Omit<PortfolioActiveResponseDTO, 'loadStatus'>): PortfolioActiveStruct
private getPortfolioActiveWithRetry(productTypes: PortfolioActiveProductType[], callback?: cacheCallback, refetchCount?: any): Promise<PortfolioActiveStruct>
public get(productTypes: PortfolioActiveProductType[], callback?: cacheCallback): Promise<PortfolioActiveStruct>
}
interface PortfolioService<Data extends Record<string, unknown>> {
  get(...args: unknown[]): Promise<Data>;
}
type PortfolioActiveStruct = Pick<PortfolioActiveProductList, ValueOf<typeof ProductKeyMapByType>>;
type PortfolioActiveProductList = {
  accounts: Record<string, Account>;
  deposits: Record<string, Deposit>;
  cards: Record<string, Card>;
  metalAccounts: Record<string, Account>;
  investAgreements: Record<string, Invest>;
  loans: Record<string, Loan>;
  insurances: Record<string, InvesmentLifeInsurance>;
  packages: Record<string, Package>;
  relations: Relation[];
  productAggregationInfoDTO: ProductAggregationInfoDTO;
  thirdClientCards: Record<string, Card>;
  loyaltyPrograms: Record<string, LoyaltyProgram>;
  wallets: Record<string, any>;
  escrowAccounts: Record<string, Account>;
  npfAccounts: Record<string, any>;
  technicalAccounts: Record<string, any>;
  technicalCards: Record<string, any>;
  investmentContracts: Record<string, any>;
  packagesSecondLevel: Record<string, PackageSecondLevel>;
  ibsContracts: Record<string, any>;
  pifs: Record<string, any>;
};
interface Account {
  active: boolean;
  isArrested: boolean;
  publicId: string;
  balance: MoneyAmount;
  closeDate: string;
  endDate: string;
  // id
  key: string;
  mainPage: boolean;
  name: string;
  // Account Number
  number: string;
  order: number;
  status: AccountStatus;
  type: ProductType;
  openDate: string;
  classType: string;
  statusDisplayName: string;
  alias?: string;
  productState?: string;
  actualTime?: string;
  /**
   * @deprecated system should not be used, use systemCode
   */
  system?: string;
  systemCode: SYSTEM_CODE;
  inMigrationProcess?: boolean;
  overdraft?: number;
  branch?: string;
  subProductType?: string;
  debitOperation?: boolean;
}
interface MoneyAmount {
  amount: number;
  currency: CurrencyNameISO;
}
type CurrencyNameISO =
  | 'RUB'
  | 'RUR'
  | 'USD'
  | 'EUR'
  | 'GBP'
  | 'CHF'
  | 'SEK'
  | 'JPY'
  | 'CNY'
  // металлы
  | 'XAU'
  | 'XAG'
  | 'XPT'
  | 'XPD'
  | 'AMD';
/**
 * Статус счета.
 * CLOSED - Закрыт.
 * OPEN - Открыт.
 * LOCKED - Блокирован.
 * INACTIVE - Неактивен.
 * RESERVED - Зарезервирован.
 * CLOSING - Закрывается.
 * ARREST - Арест.
 */
type AccountStatus = 'CLOSED' | 'OPEN' | 'LOCKED' | 'INACTIVE' | 'RESERVED' | 'CLOSING' | 'ARREST';
type ProductType =
  | 'UNDEFINED'
  | 'MASTER_ACCOUNT'
  | 'MASTER_ACCOUNT_CARD'
  | 'SETTLEMENT_ACCOUNT'
  | 'METALL_ACCOUNT'
  | 'INVESTMENT_ACCOUNT'
  | 'SAVING_ACCOUNT'
  | 'LOAN_ACCOUNT'
  | 'TrivialAccount'
  | 'CARD_ACCOUNT'
  | 'DEBET_CARD'
  | 'DEBET_CARD_ACCOUNT'
  | 'MULTY_CURRENCY_DEBET_CARD'
  | 'MULTY_CURRENCY_DEBET_CARD_ACCOUNT'
  | 'CREDIT_CARD'
  | 'CREDIT_CARD_ACCOUNT'
  | 'DEPOSIT'
  | 'DEPOSIT_ACCOUNT'
  | 'MulticurrencyDeposit'
  | 'MulticurrencyDepositAccount'
  | 'CREDIT'
  | 'CREDIT_ACCOUNT'
  | 'CREDIT_LINE'
  | 'PIGGY_BANK'
  | 'CreditLineAccount'
  | 'MORTGAGE'
  | 'BankProductCollection'
  | 'Autopayment'
  | 'BrokerageInvestmentAccount'
  | 'BrokerageDepoAccount'
  | 'FinancialInstrument'
  | 'UserPersonalInfo'
  | 'CustomerQualificationByPayrollInfo'
  | 'CURRENT_ACCOUNT'
  | 'ESCROW'
  | 'INVESTMENT_LIFE_INSURANCE'
  | 'SAFE_BOX'
  | 'MONEY_BOX_PLUS'
  | 'VTB_ACCOUNT'
  | 'INSURANCE';
enum SYSTEM_CODE {
  UNDEFINED,
  IRBIS,
  OPENWAY,
  BISQUIT,
  PROFILE,
  M_BANK,
  Z_FRONT,
  CFT,
  OPENWAY_NEW,
  NPF,
  OPENWAY_MBANK,
  SOGAZ_LIFE,
  USMZ,
  CFT_LOAN,
  DIGR,
  INSURANCE_STORAGE,
  POCHTA_BANK,
  OPENWAY_VTB,
  PPOP,
  LOYALTY,
  IBS,
  INS_EXTERNAL_CONTRACT,
  SIGMA_GF,
}
interface Deposit {
  active: boolean;
  balance: MoneyAmount;
  openDate: string;
  closeDate: string;
  endDate: string;
  key: string;
  publicId: string;
  mainPage: boolean;
  name: string;
  number: string;
  order: number;
  status: ContractStatus;
  type: ProductType;
  rate: number;
  classType: string;
  statusDisplayName: string;
  alias?: string;
  savingGoal?: SavingGoalType;
  monthProfit?: number;
  ver?: number;
  productState?: string;
  actualTime?: string;
  /**
   * @deprecated system should not be used, use systemCode
   */
  system?: string;
  systemCode: SYSTEM_CODE;
  planningAccruedInterestEndMonth?: number;
  inMigrationProcess?: boolean;
  branch?: string;
  subProductType?: string;
}
/**
 * Статус договора.
 * CLOSED - Закрыт.
 * OPEN - Открыт.
 */
declare type ContractStatus = 'CLOSED' | 'OPEN';
type SavingGoalType = {
  accountPublicId: string;
  endDate: string;
  goalName: string;
  goalAmount: number;
  startDate: string;
  category?: string;
  startSum?: number;
  status?: string;
};
interface Card {
  key: string;
  publicId: string;
  order: number;
  type: ProductType;
  name: string;
  number: string;
  paySystem: PaySystem;
  amount: MoneyAmount;
  bonusProgram: string;
  design: string;
  icon: string;
  threadClient: boolean;
  active: boolean;
  mainPage: boolean;
  status: string;
  classType: string;
  statusDisplayName: string;
  cardHolder: string;
  alias?: string;
  actualTime?: string;
  productState?: string;
  cardHolderClientId?: string;
  thirdClient?: boolean;
  // openDate: string;
  accountKey: string; // Всегда есть у вложенных карт, отсутствует у карт без связей
  emosible: string;
  parentKey?: string;
  minNextPaymentAmount: number;
  nextPaymentDate: string;
  pastDueTotal: number;
  creditLimit: number;
  minNextPaymentAmountWithInstallment?: number;
  totalLiability: number;
  multiCurrencyCard?: MoneyAmount[];
  openDate?: string;
  closeDate?: string;
  isVirtualCard?: boolean;
  /**
   * @deprecated system should not be used, use systemCode
   */
  system?: string;
  systemCode: SYSTEM_CODE;
  cardReissuedStatus?: number;
  isPersonPersonalized?: boolean;
  category?: string;
  accountHolder?: string;
  accountHolderClientId?: string;
  isThirdClientCard?: boolean;
  logisticStatusCode?: string;
  ownFunds?: {
    amount: number;
    currency: string;
  };
}
type PaySystem = 'VISA' | 'MC' | 'MIR';
interface Invest {
  active: boolean;
  balance: MoneyAmount;
  key: string;
  publicId: string;
  mainPage: boolean;
  name: string;
  number: string;
  order: number;
  relativeRevaluation: number;
  revaluation: number;
  status: AccountStatus;
  type: ProductType;
  productState?: string;
  actualTime?: string;
  /**
   * @deprecated system should not be used, use systemCode
   */
  system?: string;
  systemCode: SYSTEM_CODE;
  openDate: undefined;
  alias?: string;
  isQi?: boolean;
  subContractKind?: number;
  contractType: 'IndividualContract' | 'BrokerContract';
}
interface Loan {
  account: string;
  active: boolean;
  balance: MoneyAmount;
  closeDate: string;
  endDate: string;
  key: string;
  publicId: string;
  loantype: LoanType;
  mainPage: boolean;
  name: string;
  nextPaymentAmount: number;
  nextPaymentDate: string;
  nextPaymentEndDate: string;
  order: string;
  past: boolean;
  pastSumm: number;
  status: ContractStatus;
  type: ProductType;
  number: string;
  openDate: string;
  organisationUnit: string;
  classType: string;
  statusDisplayName: string;
  alias?: string;
  productState?: string;
  actualTime?: string;
  /**
   * @deprecated system should not be used, use systemCode
   */
  system?: string;
  systemCode: SYSTEM_CODE;
  inMigrationProcess?: boolean;
  branch?: string;
  subProductType?: string;
}
type LoanType =
  | 'KN'
  | 'MORTGAGE'
  | 'AVTO'
  | 'UNDEFINED'
  | 'REVOLVING_CREDIT_LINE_SUB_ACCOUNT'
  | 'REVOLVING_CREDIT_LINE'
  | 'REVOLVING_CREDIT_LINE_PMT'
  | 'SUB_ACCOUNT'
  | 'INSTALLMENT_LOAN'
  | 'DEMAND_LOAN'
  | 'CREDIT_OVERDRAFT_PROTECTION'
  | 'OVERDRAFT_RC'
  | 'COMERCIAL_LOAN'
  | 'CREDIT_BALANCE'
  | 'CREDIT_CARD'
  | 'CREDIT_CARD_24';
interface InvesmentLifeInsurance {
  status: string;
  publicId: string;
  contractNumber: string;
  actualTime: string;
  productState: string;
  key: string;
  order: number;
  mainPage: boolean;
  classType: string;
  name: string;
  statusDisplayName: string;
  /**
   * @deprecated system should not be used, use systemCode
   */
  system?: string;
  systemCode: SYSTEM_CODE;
  detailAction: string;
  type: ProductType;
  number: string;
  balance: {
    currency: string;
    amount: number;
  };
  active: boolean;
  openDate: string;
  endDate: string;
  isArrested: boolean;
  isFavourite: boolean;
}
interface Package {
  active: boolean;
  actualTime: string;
  balance?: number;
  bonusOptions?: BonusOption[];
  closeDate?: string;
  endDate: string;
  startDate: string;
  fio?: string;
  id: string;
  miles?: number;
  bonusAmount?: number;
  name: string;
  title?: 'Package';
  bonusAmountAccount?: string;
  milesAccount?: string;
  balanceAccount?: string;
}
interface BonusOption {
  optionId: string;
  optionName: string;
  startDate: string;
  stopDate: string;
}
interface Relation {
  type: RelationType;
  parentId: string;
  childId: string;
  role: string;
}
type RelationType =
  | 'CARD_ACCOUNT'
  | 'CARD_MASTER_ACCOUNT'
  | 'CARD_LOAN'
  | 'LOAN_ACCOUNT'
  | 'DEPOSITE_ACCOUNT'
  | 'CARD_MAINCARD';
interface ProductAggregationInfoDTO {
  credit: BaseAggregationType;
  products: ProductAggregationProduct[];
  self: BaseAggregationType;
  summary: BaseAggregationType;
  currencyBalanceList: CurrencyBalanceItem[];
}
type BaseAggregationType = {
  amount: number;
  converted: boolean;
  currency: CurrencyNameISO;
};
type ProductAggregationProduct = {
  id: string;
  publicId?: string;
  productBalances: ProductBalance[];
  productName: string;
  productType: ProductType;
};
type ProductBalance = {
  amount: number;
  amountRUB?: number;
  balanceCategory: string;
  currency: CurrencyNameISO;
};
type CurrencyBalanceItem = {
  currency: string;
  amount: number;
  productCategory: ProductCategory;
  converted: boolean;
};
type ProductCategory = typeof SUMMARY_CATEGORY | typeof CREDIT_CATEGORY | typeof SELF_CATEGORY;
const SUMMARY_CATEGORY: "SUMMARY"
const CREDIT_CATEGORY: "CREDIT"
const SELF_CATEGORY: "SELF"
interface LoyaltyProgram {
  name?: string;
  code?: string;
  status?: string;
  accounts?: LoyaltyAccount[];
  options?: LoyaltyOption[];
  cards?: LoyaltyBonusCard[];
  isActive?: boolean;
  categories?: LoyaltyCategory[];
}
interface LoyaltyAccount {
  accountNumber?: string;
  currency?: string;
  balance?: number;
  productId?: string;
}
interface LoyaltyOption {
  name?: string;
  code?: string;
  startDate?: string;
  closeDate?: string;
  createTime?: string;
}
interface LoyaltyBonusCard {
  maskedNumber?: string;
  expiryDate?: string;
  status?: string;
  isBlocked?: boolean;
  timestamp?: string;
  dpan?: string;
}
interface LoyaltyCategory {
  id?: string;
  code?: string;
  startDate?: string;
  endDate?: string;
  createTime?: string;
  operatorId?: string;
  initiatorService?: string;
  system?: string;
  categoryAttributes?: LoyaltyCategoryAttributes;
  additionalParameters?: LoyaltyCategoryAdditionalParameters[];
}
interface LoyaltyCategoryAttributes {
  name?: string;
  rate?: number;
  cap?: number;
  mcc?: number[];
  description?: string;
}
interface LoyaltyCategoryAdditionalParameters {
  name?: string;
  value?: string;
}
interface PackageSecondLevel {
  id?: string;
  name?: string;
  active?: boolean;
  startDate?: string;
  endDate?: string;
  closeDate?: string;
  actualTime?: string;
  productState?: ProductState;
  system?: PackageSecondLevelSystem;
  systemCode?: SYSTEM_CODE;
}
type ProductState =
  | 'PRODUCT_ACTUAL'
  | 'BACK_SYSTEM_NOT_READY'
  | 'BACK_SYSTEM_ERROR'
  | 'BACK_SYSTEM_OFFLINE'
  | 'ALL_SYSTEM_OFFLINE'
  | 'BANK_RELEASE';
type PackageSecondLevelSystem =
  | SubSystems
  | 'USMZ'
  | 'DIGR'
  | 'POCHTA_BANK'
  | 'OPENWAY_VTB'
  | 'PPOP'
  | 'LOYALITY'
  | 'IBS'
  | 'INS_EXTERNAL_CONTRACT'
  | 'SIGMA_GF'
  | 'PPRS'
  | 'PPCF';
type SubSystems =
  | 'BISQUIT'
  | 'CFT'
  | 'IRBIS'
  | 'M_BANK'
  | 'NPF'
  | 'OPENWAY'
  | 'OPENWAY_MBANK'
  | 'OPENWAY_NEW'
  | 'PROFILE'
  | 'SERVICE_BALANCE'
  | 'SOGAZ_LIFE'
  | 'UNDEFINED'
  | 'CFT_LOAN'
  | 'Z_FRONT'
  | 'INSURANCE_STORAGE';
const ProductKeyMapByType: { readonly CARD: "cards"; readonly INSURANCE: "insurances"; readonly INVEST_PRODUCT: "investAgreements"; readonly LOAN: "loans"; readonly LOYALTY_PROGRAM: "loyaltyPrograms"; readonly METAL: "metalAccounts"; readonly PACKAGE: "packages"; readonly SAVING: "deposits"; readonly WALLET: "wallets"; readonly ACCOUNT: "accounts"; readonly ESCROW: "escrowAccounts"; readonly NPF_ACCOUNT: "npfAccounts"; readonly THIRD_CLIENT_CARD: "thirdClientCards"; readonly TECHNICAL_CARD: "technicalCards"; readonly TECHNICAL_ACCOUNT: "technicalAccounts"; readonly INVEST_CONTRACT: "investmentContracts"; readonly PACKAGE_SECOND_LEVEL: "packagesSecondLevel"; readonly IBS_CONTRACT: "ibsContracts"; readonly PIF: "pifs"; }
type PortfolioActiveProductType =
  | 'ACCOUNT'
  | 'CARD'
  | 'SAVING'
  | 'LOAN'
  | 'INSURANCE'
  | 'METAL'
  | 'INVEST_PRODUCT'
  | 'WALLET'
  | 'PACKAGE'
  | 'LOYALTY_PROGRAM'
  | 'ESCROW'
  | 'THIRD_CLIENT_CARD'
  | 'NPF_ACCOUNT'
  | 'TECHNICAL_CARD'
  | 'TECHNICAL_ACCOUNT'
  | 'INVEST_CONTRACT'
  | 'IBS_CONTRACT'
  | 'PIF'
  | 'PACKAGE_SECOND_LEVEL';
type PortfolioActiveResponseDTO = PortfolioActiveProductList & PortfolioActiveState;
type PortfolioActiveState = {
  loadStatus: 'LOADED' | 'LOADING';
};
type cacheCallback = (
  data: PortfolioActiveStruct,
  isLoading?: boolean,
  isError?: boolean,
  noEmit?: boolean,
) => void;
class PortfolioCacheWithState extends PortfolioCache<PortfolioCacheWithStateStruct> {
constructor()
subscribeOverride(fn: Observer<[PortfolioCacheWithStateStruct]>, options?: MethodOptions): () => void
toCacheOverride(data: PortfolioActiveStruct, isLoading?: boolean, isError?: boolean, noEmit?: any): void
fromCacheOverride(keys: Array<keyof PortfolioCacheWithStateStruct>, options?: MethodOptions): Pick<PortfolioCacheWithStateStruct, any> | null
}
/**
 * Не использовать как универсальный кэш, решение требует переработки
 * @deprecated
 */
class PortfolioCache<Data extends Record<string, unknown>> {
constructor(private defaultValue?: Data)
private cache: Map<keyof Data, Data[keyof Data]>
private subject$: IObservable<[Data]>
subscribe(fn: Observer<[Data]>): () => void
toCache(data: Data, noEmit?: any): undefined
fromCache<Keys extends Array<keyof Data>>(keys: Keys): Result<Data, Keys> | null
invalidateCache(): void
}
type Result<Data extends Record<string, unknown>, K extends Array<keyof Data>> = K['length'] extends 0
  ? Data
  : Pick<Data, K[number]>;
type PortfolioCacheWithStateStruct = PortfolioActiveStruct & PortfolioState;
type PortfolioState = { _state?: PortfolioStateItems };
type PortfolioStateItems = { [K in keyof PortfolioActiveStruct]: ProductState_1 };
type ProductState_1 = {
  isLoading: boolean;
  isError: boolean;
  isRequested: boolean;
};
type MethodOptions = {
  withState?: boolean;
};
class PortfolioArchive implements PortfolioAdapter {
constructor(private service: PortfolioArchiveService, private cacheService: PortfolioCacheWithState, eventBus: EventBus<MappedType<EventBusCommonEvents>>)
public subscribe: (fn: Observer<[PortfolioCacheWithStateStruct]>, options?: MethodOptions | undefined) => () => void
private currentPromise: Promise<PortfolioActiveProductList> | null
public get<K extends PortfolioArchiveProductType[]>(productTypes: K, options?: MethodOptions): Promise<Result<PortfolioArchiveStruct, (typeof ProductKeyMapByType_1)[K[number]][]>>
}
class PortfolioArchiveService implements PortfolioService<PortfolioArchiveProductList> {
constructor()
private getPortfolioArchive(): PortfolioActiveResponseDTO
private getPortfolioArchiveWithRetry(callback?: cacheCallback_1, refetchCount?: any): Promise<PortfolioArchiveProductList>
public get(callback?: cacheCallback_1): Promise<PortfolioArchiveProductList>
}
type PortfolioArchiveProductList = PortfolioActiveProductList;
type cacheCallback_1 = (
  data: PortfolioActiveStruct,
  isLoading?: boolean,
  isError?: boolean,
  noEmit?: boolean,
) => void;
type PortfolioArchiveProductType = PortfolioActiveProductType;
type PortfolioArchiveStruct = PortfolioActiveStruct;
const ProductKeyMapByType_1: { readonly CARD: "cards"; readonly INSURANCE: "insurances"; readonly INVEST_PRODUCT: "investAgreements"; readonly LOAN: "loans"; readonly LOYALTY_PROGRAM: "loyaltyPrograms"; readonly METAL: "metalAccounts"; readonly PACKAGE: "packages"; readonly SAVING: "deposits"; readonly WALLET: "wallets"; readonly ACCOUNT: "accounts"; readonly ESCROW: "escrowAccounts"; readonly NPF_ACCOUNT: "npfAccounts"; readonly THIRD_CLIENT_CARD: "thirdClientCards"; readonly TECHNICAL_CARD: "technicalCards"; readonly TECHNICAL_ACCOUNT: "technicalAccounts"; readonly INVEST_CONTRACT: "investmentContracts"; readonly PACKAGE_SECOND_LEVEL: "packagesSecondLevel"; readonly IBS_CONTRACT: "ibsContracts"; readonly PIF: "pifs"; }
class PortfolioCurrencies extends PortfolioCache<CurrenciesStruct> implements PortfolioAdapter {
constructor(private service: PortfolioCurrenciesService)
private currentPromise: Promise<CurrenciesResponseDTO> | null
 get<K extends (keyof CurrenciesStruct)[]>(keys: K): Promise<Result<CurrenciesStruct, K>>
}
type CurrenciesStruct = CurrenciesResponseDTO;
type CurrenciesResponseDTO = {
  currencies: Currency[];
};
type Currency = CurrencyBase | CurrencyBankRated;
type CurrencyBase = {
  symbol?: string;
  id: string;
  sell: number;
  buy: number;
  displayCode?: string;
  description?: string;
  shortName?: string;
  multiplier?: number;
  preciousMetal?: boolean;
  isCbRate?: boolean;
  cbTrend: 'DROP' | 'INCREASE' | 'NOT_CHANGED' | 'UNKNOWN';
};
type CurrencyBankRated = CurrencyBase & {
  updateTime?: string;
  sellTrend: 'DROP' | 'INCREASE' | 'NOT_CHANGED';
  buyTrend: 'DROP' | 'INCREASE' | 'NOT_CHANGED';
};
class PortfolioCurrenciesService implements PortfolioService<CurrenciesResponseDTO> {
constructor()
protected getPortfolioCurrencies(params?: GetPortfolioCurrencies): CurrenciesResponseDTO
public get(): Promise<CurrenciesResponseDTO>
}
type GetPortfolioCurrencies = {
  queryParams?: GetPortfolioCurrenciesParamsDTO;
};
type GetPortfolioCurrenciesParamsDTO = {
  currency_cb: boolean;
};
class UserService {
constructor(service: typeof userSegmentService, private coreSettingsService: CoreSettingsService)
private role: Role | "UNSET"
private accessMode: "UNSET" | AccessMode
private readonly privateUserPackage: UserSegmentService
private isDULValid: boolean
private isDNTValid: boolean
private readOnlyReasonCode: ReadOnlyReasonCode | null
private static instance: UserService
static getInstance(): UserService
get userPackage(): UserSegmentService
/**
   * Метод для установки значения поля isDNTValid
   */
private setIsDNTValid(): void
/**
   * Метод для установки значения поля readOnlyReasonCode
   * @returns {ReadOnlyReasonCode | null}
   * @private
   */
private setReadOnlyReasonCode(): ReadOnlyReasonCode | null
/**
   * Метод для установки значения поля isDULValid (валидность документов удостоверяющих личность)
   */
private setIsDULValid(): undefined
/**
   * Метод возвращает роль пользователя, если значение не установлено, вернется 'UNSET'
   * @returns {Role | "UNSET"}
   */
getRole(): Role | "UNSET"
/**
   * Метод для установки роли пользователя, для сброса значения ставится 'UNSET'
   * Устанавливается при перезагрузке страницы в инициализации публичной зоны, либо при логинизации со страницы авторизации
   * @param {Role | "UNSET"} role
   */
setRole(role: Role | 'UNSET'): void
/**
   * Метод возвращает уровень доступа пользователя, если значение не установлено, вернется 'UNSET'
   * @returns {AccessMode | "UNSET"}
   */
getAccessMode(): "UNSET" | AccessMode
/**
   * Метод для установки уровня доступа пользователя, для сброса значения ставится 'UNSET'
   * @param {AccessMode | "UNSET"} mode
   */
setAccessMode(mode: AccessMode | 'UNSET'): void
/**
   * Метод для получения значения поля isDULValid (валидность документов удостоверяющих личность)
   * @returns {boolean}
   */
getIsDULValid(): boolean
/**
   * Метод для получения значения поля isDNTValid
   * @returns {boolean}
   */
getIsDNTValid(): boolean
/**
   * Метод для получения значения поля readOnlyReasonCode
   * @returns {ReadOnlyReasonCode | null }
   */
getReadOnlyReasonCode(): ReadOnlyReasonCode | null
/**
   * Метод для проверки верхнеуровнего корса на все блокировки
   * @returns {boolean}
   */
isRestrictionsEnable(): boolean
/**
   * Метод для вычисления всех блокировок
   */
checkRestrictions(): undefined
/**
   * Метод для получения приоритетной блокировки
   * @returns {Restriction | null}
   */
getRestriction(): Restriction | ReadOnlyReasonCode | null
/**
   * Данные пользователя, наблюдаемый объект
   * */
data: ObservableObject<Partial<{ maskedTrustedPhoneNumber: string; firstName: string; firstNameLatin: string; lastName: string; lastNameLatin: string; middleName: string; clientId: string; channel: string; thisChannelAccess: string; lastChannelAccess: string; birthday: string; branchBik: string; branchName: string; cardBalanceKindId: string; email: string; phoneMobile: string; phoneWork: string; registrationDate: string; regionCode: string; regionName: string; citizenship: string; gender: string; unc: string; userInfoId: number; accessLevel: "FULL_ACCESS" | "NO_ACCESS" | "NO_ACCESS_IN_CHANNEL" | "READ_ONLY"; hasNpfAccounts: boolean; isFirstVisit: boolean; isNewClient: boolean; hasDko: boolean; isRegionConfirmed: boolean; isVip: boolean; clientAlias: string; segment: UserSegmentType[]; noValidDUL: boolean; noValidDNT: boolean; AdditionalCardPerson: string; category: "CHILD"; userInfoResponseChannel: UserInfoResponseChannel; readOnlyReasonCode: ReadOnlyReasonCode; }>>
/**
   * Метод для обновления данных пользователя (поле data)
   * */
updateData(newData: Partial<IUserData>): void
/**
   * Подписка на изменнения данных пользователя (возвращает функцию для отписки)
   * */
subscribe(onChange: CallbackFn<IUserData>): () => void
/**
   *  Метод для очистки инстанса. Роль и уровень доступа устанавливаются в 'UNSET'. Данные очищаются
   */
clear(): void
}
type Role = (typeof ROLE)[keyof typeof ROLE];
const ROLE: { readonly MAIN: "MAIN"; readonly LITE: "LITE"; readonly CHILD: "CHILD"; }
type AccessMode = (typeof ACCESS_MODE)[keyof typeof ACCESS_MODE];
const ACCESS_MODE: { readonly FULL_ACCESS: "FULL_ACCESS"; readonly NO_ACCESS: "NO_ACCESS"; readonly NO_ACCESS_IN_CHANNEL: "NO_ACCESS_IN_CHANNEL"; }
class UserSegmentService {
constructor(private hcmsService: HcmsService, private analytics: AnalyticsService)
private subject$: IObservable<[UserSegmentServiceEventsType]>
private userPackageCachedPromise: Promise<IUserPackageData | null> | null
private packageId: string
private packageVisualization: { enabled: boolean; segmentId: string; minTitle: string; midTitle: string; maxTitle: string; theme: { LIGHT: { background: { primary: string; secondary?: string | undefined; gradient?: string | undefined; blurBackgroundImage?: string | undefined; }; animation?: { image: string; animationDuration?: AnimationDuration | undefined; } | undefined; }; DARK: { background: { primary: string; secondary?: string | undefined; gradient?: string | undefined; blurBackgroundImage?: string | undefined; }; animation?: { image: string; animationDuration?: AnimationDuration | undefined; } | undefined; }; }; }
private fetchHcmsSegmentationContent(): Promise<UserSegmentHcmsContentResponseType> | undefined
private fetchUserPackages(): Promise<IUserPackageData | null>
/**
   * Метод получения активного пакета пользователя
   * @returns {Promise<IUserPackageData | null>}
   */
public getUserPackages(): Promise<IUserPackageData | null>
public get id(): string
public get visualization(): { enabled: boolean; segmentId: string; minTitle: string; midTitle: string; maxTitle: string; theme: { LIGHT: { background: { primary: string; secondary?: string | undefined; gradient?: string | undefined; blurBackgroundImage?: string | undefined; }; animation?: { image: string; animationDuration?: AnimationDuration | undefined; } | undefined; }; DARK: { background: { primary: string; secondary?: string | undefined; gradient?: string | undefined; blurBackgroundImage?: string | undefined; }; animation?: { image: string; animationDuration?: AnimationDuration | undefined; } | undefined; }; }; }
public subscribe(callback: Observer<[UserSegmentServiceEventsType]>): () => void
public clearState(): void
}
type IUserPackageData = {
  packageList: Package[];
};
type UserSegmentsVisualisationThemeType = {
  LIGHT: ColorModeType;
  DARK: ColorModeType;
};
type ColorModeType = {
  background: { primary: string; secondary?: string; gradient?: string; blurBackgroundImage?: string };
  animation?: AnimationType;
};
type AnimationType = {
  image: string;
  animationDuration?: AnimationDuration;
};
interface AnimationDuration {
  common: number;
  rotate: number;
}
type UserSegmentServiceEventsType = { type: 'set'; payload: string };
type ReadOnlyReasonCode = (typeof READ_ONLY_REASON_CODE)[keyof typeof READ_ONLY_REASON_CODE];
const READ_ONLY_REASON_CODE: { readonly DBO_LOCKED_SLEEPING: "DBO_LOCKED_SLEEPING"; readonly UPDATING_DNT: "UPDATING_DNT"; readonly UPDATING_IMSI: "UPDATING_IMSI"; readonly FRAUD_read_only_standart: "FRAUD_read_only_standart"; readonly FRAUD_read_only_hard: "FRAUD_read_only_hard"; readonly SECURITY_DECISION_ufm_read: "SECURITY_DECISION_ufm_read"; readonly SECURITY_DECISION_skik_read: "SECURITY_DECISION_skik_read"; }
const userSegmentService: UserSegmentService
type Restriction = (typeof RESTRICTION)[keyof typeof RESTRICTION];
const RESTRICTION: { readonly DNT: "DNT"; readonly DUL: "DUL"; }
class ObservableObject<T extends Base> {
constructor(data?: T)
private subject: IObservable<[Events<T, keyof T, T[keyof T]>]>
values: T
get<K extends keyof T>(key: K): T[K]
set<K extends keyof T>(key: K, value: T[K]): void
update(newValues: Partial<T>): void
delete<K extends keyof T>(key: K): void
clear(): void
get size(): number
subscribe(fn: CallbackFn<T>): () => void
unsubscribe(fn: CallbackFn<T>): void
}
type Base = Record<string, unknown>;
type CallbackFn<T extends Base> = (event: Events<T>) => void;
type Events<T extends Base, K extends keyof T = keyof T, V extends T[K] = T[K]> =
  | Set<T, K, V>
  | Update<T>
  | Delete<T, K>
  | Clear<T>;
type Set<T extends Base, K extends keyof T, V extends T[K]> = {
  type: 'set';
  value: V;

  key: K;
  oldValue: V | undefined;
};
type Update<T extends Base> = {
  type: 'update';
  values: T;
  updatedKeys: Array<keyof T>;
};
type Delete<T extends Base, K extends keyof T> = {
  type: 'delete';
  values: Partial<T>;
  key: K;
};
type Clear<T extends Base> = {
  type: 'clear';
  values: Partial<T>;
};
type IUserData = Partial<{
  maskedTrustedPhoneNumber: string;
  firstName: string;
  firstNameLatin: string;
  lastName: string;
  lastNameLatin: string;
  middleName: string;
  clientId: string;
  channel: string;
  thisChannelAccess: string;
  lastChannelAccess: string;
  birthday: string;
  branchBik: string;
  branchName: string;
  cardBalanceKindId: string;
  email: string;
  phoneMobile: string;
  phoneWork: string;
  registrationDate: string;
  regionCode: string;
  regionName: string;
  citizenship: string;
  gender: string;
  unc: string;
  userInfoId: number;
  accessLevel: AccessLevelType;
  hasNpfAccounts: boolean;
  isFirstVisit: boolean;
  isNewClient: boolean;
  hasDko: boolean;
  isRegionConfirmed: boolean;
  isVip: boolean;
  clientAlias: string;
  segment: UserSegmentType[];
  /**
   * Флаг обозначающий текущий статус актуальности ДУЛ
   * true - просрочен
   * false - актуален
   *  */
  noValidDUL: boolean;
  noValidDNT: boolean;
  AdditionalCardPerson: string;
  category: UserCategory;
  userInfoResponseChannel: UserInfoResponseChannel;
  readOnlyReasonCode: ReadOnlyReasonCode;
}>;
type AccessLevelType = (typeof accessLevels)[number];
const accessLevels: readonly ["FULL_ACCESS", "NO_ACCESS", "NO_ACCESS_IN_CHANNEL", "READ_ONLY"]
type UserSegmentType = 'SELF_EMPLOYED' | '203' | '202' | '207' | '208';
type UserCategory = (typeof USER_CATEGORY)[keyof typeof USER_CATEGORY];
const USER_CATEGORY: { readonly CHILD: "CHILD"; }
type UserInfoResponseChannel = 'WEB' | 'MOB' | 'MESSENGER_TELEGRAM' | 'MESSENGER_VK';
class LayoutService<T = string> {
constructor()
private readonly partsMap: PartsMap<T>
showSplash(): void
hideSplash(): void
isVisible(part: PartName): boolean
show(parts: PartName | PartName[], id: T): void
hide(parts: PartName | PartName[], id: T): void
clear(part: PartName): void
subscribe(part: PartName, fn: Observer<[LayoutVisibilityEvent]>): () => void
unsubscribe(part: PartName, fn: Observer<[LayoutVisibilityEvent]>): void
}
class LayoutItemToggle<T> {
constructor(visible?: any)
private subject$: IObservable<[LayoutVisibilityEvent]>
private visible: boolean
private hiddenStack: Set<T>
private add(item: T): undefined | Set<T>
private delete(item: T): boolean
private emitEvent(): void
isVisible(): boolean
getStack(): Set<T>
hide(id: T): undefined
show(id: T): undefined
clearStack(): void
subscribe(fn: Observer<[LayoutVisibilityEvent]>): () => void
unsubscribe(fn: Observer<[LayoutVisibilityEvent]>): void
}
type LayoutVisibilityEvent = { type: 'toggle'; isVisible: boolean };
type PartsMap<T> = Record<PartName, LayoutItemToggle<T>>;
type PartName = ValueOf<typeof LAYOUT_PARTS>;
const LAYOUT_PARTS: { readonly FOOTER: "footer"; readonly HEADER: "header"; readonly TABBAR: "tabBar"; readonly NAVBAR: "navBar"; readonly SIDEBAR: "sidebar"; readonly ASIDE_NAV: "aside_nav"; readonly RIGHT_ASIDE: "right_aside"; readonly SEGMENT_BACKGROUND: "segment_background"; }
class ModalsService extends Observable<ModalItem[]> {
constructor()
private queue: Map<string, ModalItem>
private isInQueue(modalId: ModalId): boolean
private a11yFocusOnAnchor(modalItem: ModalItem): void
get queueValues(): ModalItem[]
get queueIds(): string[]
get isEmpty(): boolean
openModal<I extends ModalItem>(modalItem: I): void
closeModal(modalId?: ModalId): void
clearQueue(): void
}
const Observable: ObservableConstructor
type ObservableConstructor = {
  new <T1>(): IObservable<[T1]>;
  new <T1, T2>(): IObservable<[T1, T2]>;
  new <T1, T2, T3>(): IObservable<[T1, T2, T3]>;
  readonly prototype: IObservable<any>;
};
type ModalItem = MountedModalItem | CreateModalItem;
type MountedModalItem<D = unknown> = {
  a11y?: ModalA11Y;
  /** Уникальный идентификатор */
  id: ModalId;
  data?: D;
};
type ModalA11Y = {
  /** Ссылка на элемент, для фокуса при закрытии модального окна */
  anchorAfterClose?: HTMLElement | null;
};
type ModalId = string;
type CreateModalItem = {
  a11y?: ModalA11Y;
  /** Уникальный идентификатор */
  id: ModalId;
  element: import('react').ReactElement;
};
/**
 * Инструмент для получения манифестов микрофронтенд приложений
 * @example
 * manifest.getScope('platform') // получение всех настроек в скоупе
 * manifest.getUrl('platform', 'mf_1488_admin_panel') // получение урла микрофронта
 * manifest.isMicrofrontendEnabled('platform', 'mf_1488_admin_panel') // получение состояния отображения микрофронта
 * */
class Manifest {
constructor()
/**
   * Получение всех конфигов по имени настройки из core-setting-ов
   * @param {string} scope - название настройки в core-settings без префикса mf_settings_
   * */
public getScope(scope: string): { [x: string]: string; } & { [key: string]: string; }
/**
   * Получение урла микрофронта из скоупа
   * @param {string} scope - название настройки в core-settings без префикса mf_settings_
   * @param {string} name - название микрофронта
   * */
public getUrl(scope: string, name: string): string
/**
   * Получение состояния отображения микрофронта
   * @param {string} scope - название настройки в core-settings без префикса mf_settings_
   * @param {string} name - название микрофронта
   * */
public isMicrofrontendEnabled(scope: string, name: string): boolean
}
const coreSettingsService: CoreSettingsService<string>
class MFLoader {
constructor()
importMF: <M = unknown>(importPath: `${string}/${string}/${string}`, options?: LoadMFOptions) => Promise<M>
}
class ThemeService {
constructor()
private static instance: ThemeService | undefined
public static getInstance(): ThemeService
private static isThemeMode(modeFromStorage: string | null): modeFromStorage is ThemeModes
private theme: DefaultTheme
private isInitiated: boolean
private subject: IObservable<[ThemeServiceEvents]>
private addBrowserModeListener(): void
/**
   * Инициализация сервиса
   * */
init(): undefined
/**
   * Получение текущего цветового режима
   * @return ThemeModes
   * */
get currentMode(): ThemeModes
/**
   * Получение текущих цветов в зависимости от текущего режима
   * */
get currentColors(): { omega: any; uikit: { specialStatic: { primeBackground: string; primePressedButton: string; primeHoverButton: string; primePrimaryButton: string; softElectricBlue: string; bannerLightSecondary: string; bannerLightPrimary: string; bannerDarkSecondary: string; bannerDarkPrimary: string; bannerBlack: string; bannerWhite: string; softGray: string; softMallowPurple: string; softPurple: string; softPink: string; softRed: string; softPapaya: string; softYellow: string; softGreen: string; softTiffany: string; softSkyBlue: string; softNiceBlue: string; softBlue: string; gray: string; night: string; rainySky: string; fuchsiaDeep: string; fuchsia: string; violetDeep: string; violet: string; violetLight: string; orangeDeep: string; orange: string; orangeLight: string; yellow: string; tiffanyBlue: string; tiffanyDark: string; tiffanyDeep: string; tiffany: string; greenDeep: string; green: string; greenLight: string; blueDeep: string; blue: string; blueLight: string; }; specialInvert: { softElectricBlue: string; softGray: string; softMallowPurple: string; softPurple: string; softPink: string; softRed: string; softPapaya: string; softYellow: string; softGreen: string; softTiffany: string; softSkyBlue: string; softNiceBlue: string; softBlue: string; blueDark: string; gray: string; rainySky: string; fuchsiaDeep: string; fuchsia: string; violetDeep: string; violet: string; violetLight: string; orangeDeep: string; orange: string; orangeLight: string; yellow: string; tiffanyBlue: string; tiffanyDark: string; tiffanyDeep: string; tiffany: string; greenDeep: string; green: string; greenLight: string; blueDeep: string; blue: string; blueLight: string; }; background: { shadow: string; surfaceSuccess: string; surfaceWarn: string; surfaceDanger: string; inversion: string; cardHover: string; card: string; tertiaryHover: string; tertiary: string; header: string; celesteBlue: string; basic: string; page: string; secondary: string; primary: string; }; basic: { primaryLight: string; primary: string; disable: string; press: string; hover: string; tertiary: string; secondary: string; }; status: { pressDanger: string; hoverDanger: string; danger: string; pressSuccess: string; hoverSuccess: string; success: string; pressWarn: string; hoverWarn: string; warn: string; }; text: { staticBlack: string; staticWhite: string; inversion: string; tertiary: string; secondary: string; primary: string; }; } | { specialStatic: { primeBackground: string; primePressedButton: string; primeHoverButton: string; primePrimaryButton: string; softElectricBlue: string; bannerLightSecondary: string; bannerLightPrimary: string; bannerDarkSecondary: string; bannerDarkPrimary: string; bannerBlack: string; bannerWhite: string; softGray: string; softMallowPurple: string; softPurple: string; softPink: string; softRed: string; softPapaya: string; softYellow: string; softGreen: string; softTiffany: string; softSkyBlue: string; softNiceBlue: string; softBlue: string; gray: string; night: string; rainySky: string; fuchsiaDeep: string; fuchsia: string; violetDeep: string; violet: string; violetLight: string; orangeDeep: string; orange: string; orangeLight: string; tiffanyBlue: string; tiffanyDark: string; tiffany: string; greenDeep: string; green: string; greenLight: string; blueDeep: string; blue: string; blueLight: string; }; specialInvert: { softElectricBlue: string; softGray: string; softMallowPurple: string; softPurple: string; softPink: string; softRed: string; softPapaya: string; softYellow: string; softGreen: string; softTiffany: string; softSkyBlue: string; softNiceBlue: string; softBlue: string; blueDark: string; gray: string; rainySky: string; fuchsiaDeep: string; fuchsia: string; violetDeep: string; violet: string; violetLight: string; orangeDeep: string; orange: string; orangeLight: string; yellow: string; tiffanyBlue: string; tiffanyDark: string; tiffanyDeep: string; tiffany: string; greenDeep: string; green: string; greenLight: string; blueDeep: string; blue: string; blueLight: string; }; background: { shadow: string; header: string; surfaceSuccess: string; surfaceWarn: string; surfaceDanger: string; inversion: string; cardHover: string; card: string; tertiaryHover: string; tertiary: string; celesteBlue: string; basic: string; page: string; secondary: string; primary: string; }; status: { pressDanger: string; hoverDanger: string; danger: string; pressSuccess: string; hoverSuccess: string; success: string; pressWarn: string; hoverWarn: string; warn: string; }; text: { staticBlack: string; staticWhite: string; inversion: string; tertiary: string; secondary: string; primary: string; }; basic: { disable: string; press: string; hover: string; tertiary: string; secondary: string; primaryLight: string; primary: string; }; }; }
/**
   * Получение цветов из всех палитр в зависимости от преданного режима
   * */
getCurrentColorsByMode<M extends ThemeModes = ThemeModes>(mode: M): { omega: OmegaColors[M]; uikit: UikitColors[M]; }
/**
   * Установка цветового режима
   * */
setMode(mode: ThemeModes): void
/**
   * Сброс цветового режима на системный
   * */
resetModeToSystem(): void
/**
   * Является ли текущий режим системным
   * */
get isSystemMode(): boolean
private getSystemMode(): ThemeModes | undefined
/**
   * Подписка на измения режима и цветов (см. События). Возвращает функцию отписки
   * */
subscribe(fn: Observer<[ThemeServiceEvents]>): () => void
}
class DefaultTheme extends Theme<[IPalette<typeof omegaColors>, IPalette<typeof uikitColors>]> {
constructor(public colorPalettes: [IPalette<typeof omegaColors>, IPalette<typeof uikitColors>])
}
class Theme<P extends IPalette[] = IPalette[]> implements ITheme<P> {
constructor(public colorPalettes: P)
private $mode: "DARK" | "LIGHT"
private $currentClassName: string | undefined
isSystem: boolean
get mode(): "DARK" | "LIGHT"
private set mode(mode: any): void
setMode(mode: ThemeModes | undefined): void
}
interface IPalette<
  T extends Record<ThemeModes, Record<string, unknown>> = Record<ThemeModes, Record<string, unknown>>,
> {
  colors: T;
  classNames: { [K in ThemeModes]?: string | undefined } | undefined;
  getColorsByMode: GetColorsByMode<T>;

  getClassNameByMode(mode: ThemeModes): string | undefined;

  name: string;
}
type ThemeModes = keyof typeof THEME_MODES;
const THEME_MODES: { readonly DARK: "DARK"; readonly LIGHT: "LIGHT"; }
type GetColorsByMode<
  T extends { [K in ThemeModes]: Record<string, any> } = { [K in ThemeModes]: Record<string, any> },
> = <M extends ThemeModes>(mode: M) => T[M];
interface ITheme<P extends IPalette[] = IPalette[]> {
  mode: ThemeModes;
  isSystem: boolean;
  colorPalettes: P;
}
const omegaColors: { readonly DARK: any; readonly LIGHT: { primary4: any; primary8: any; primary12: any; primary16: any; primary24: any; primary32: any; primary40: any; primary60: any; primary70: any; primary_primary: any; primary_secondary: any; primary_tertiary: any; primaryInverted4: any; primaryInverted8: any; primaryInverted12: any; primaryInverted16: any; primaryInverted24: any; primaryInverted32: any; primaryInverted40: any; primaryInverted60: any; primaryInverted70: any; primaryInverted_primary: any; primaryInverted_secondary: any; primaryInverted_tertiary: any; constant4: any; constant8: any; constant12: any; constant16: any; constant24: any; constant32: any; constant40: any; constant60: any; constant70: any; constant80: any; constant90: any; constant_primary: any; constantInverted4: any; constantInverted8: any; constantInverted12: any; constantInverted16: any; constantInverted24: any; constantInverted32: any; constantInverted40: any; constantInverted60: any; constantInverted70: any; constantInverted_primary: any; constantInverted_secondary: any; constantInverted_tertiary: any; transparent_primary: any; brand4: any; brand8: any; brand12: any; brand16: any; brand24: any; brand32: any; brand40: any; brand_primary: any; brand_secondary: any; brand_tertiary: any; success4: any; success8: any; success12: any; success16: any; success24: any; success32: any; success40: any; success_primary: any; success_secondary: any; success_tertiary: any; info4: any; info8: any; info12: any; info16: any; info24: any; info32: any; info40: any; info_primary: any; info_secondary: any; info_tertiary: any; warning4: any; warning8: any; warning12: any; warning16: any; warning24: any; warning32: any; warning40: any; warning_primary: any; warning_secondary: any; warning_tertiary: any; critical4: any; critical8: any; critical12: any; critical16: any; critical24: any; critical32: any; critical40: any; critical_primary: any; critical_secondary: any; critical_tertiary: any; neutral4: any; neutral8: any; neutral12: any; neutral16: any; neutral24: any; neutral32: any; neutral40: any; neutral_primary: any; neutral_secondary: any; neutral_tertiary: any; text_primary: any; text_secondary: any; text_brand: any; text_success: any; text_info: any; text_warning: any; text_critical: any; text_neutral: any; text_constantPrimary: any; text_constantSecondary: any; icon_placeholder: any; icon_primary: any; icon_secondary: any; icon_brand: any; icon_success: any; icon_info: any; icon_warning: any; icon_critical: any; icon_neutral: any; icon_constantPrimary: any; icon_constantSecondary: any; elevation0_body: any; elevation0_borderNormal: any; elevation0_borderHover: any; elevation0_borderClick: any; elevation1_bodyNormal: any; elevation1_bodyHover: any; elevation1_bodyClick: any; elevation1_borderNormal: any; elevation1_borderHover: any; elevation1_borderClick: any; background0_primary: any; background0_secondary: any; background0_brand: any; background0_success: any; background0_info: any; background0_warning: any; background0_critical: any; background0_neutral: any; background1_primary: any; background1_secondary: any; background1_brand: any; background1_success: any; background1_info: any; background1_warning: any; background1_critical: any; background1_neutral: any; background2_primary: any; background2_secondary: any; background2_brand: any; background2_success: any; background2_info: any; background2_warning: any; background2_critical: any; background2_neutral: any; overlay_primary: any; informer_title: any; informer_text: any; informer_description: any; informer_closeIcon: any; informer_brand_body: any; informer_brand_border: any; informer_brand_icon: any; informer_success_body: any; informer_success_border: any; informer_success_icon: any; informer_info_body: any; informer_info_border: any; informer_info_icon: any; informer_warning_body: any; informer_warning_border: any; informer_warning_icon: any; informer_critical_body: any; informer_critical_border: any; informer_critical_icon: any; informer_neutral_body: any; informer_neutral_border: any; informer_neutral_icon: any; accordion_title: any; accordion_textValue: any; accordion_textDescription: any; accordion_textLabel: any; accordion_icon: any; link_primary_textNormal: any; link_primary_iconNormal: any; link_primary_textHover: any; link_primary_iconHover: any; link_primary_textClick: any; link_primary_iconClick: any; link_brand_textNormal: any; link_brand_textHover: any; link_brand_textClick: any; link_brand_iconNormal: any; link_brand_iconHover: any; link_brand_iconClick: any; link_success_textNormal: any; link_success_textHover: any; link_success_textClick: any; link_success_iconNormal: any; link_success_iconHover: any; link_success_iconClick: any; link_info_textNormal: any; link_info_textHover: any; link_info_textClick: any; link_info_iconNormal: any; link_info_iconHover: any; link_info_iconClick: any; link_warning_textNormal: any; link_warning_textHover: any; link_warning_textClick: any; link_warning_iconNormal: any; link_warning_iconHover: any; link_warning_iconClick: any; link_critical_textNormal: any; link_critical_textHover: any; link_critical_textClick: any; link_critical_iconNormal: any; link_critical_iconHover: any; link_critical_iconClick: any; link_neutral_textNormal: any; link_neutral_textHover: any; link_neutral_textClick: any; link_neutral_iconNormal: any; link_neutral_iconHover: any; link_neutral_iconClick: any; link_constant_textNormal: any; link_constant_textHover: any; link_constant_textClick: any; link_constant_iconNormal: any; link_constant_iconHover: any; link_constant_iconClick: any; badge_primary_body: any; badge_primary_icon: any; badge_primary_text: any; badge_brand_body: any; badge_brand_icon: any; badge_brand_text: any; badge_success_body: any; badge_success_icon: any; badge_success_text: any; badge_info_body: any; badge_info_icon: any; badge_info_text: any; badge_warning_body: any; badge_warning_icon: any; badge_warning_text: any; badge_critical_body: any; badge_critical_icon: any; badge_critical_text: any; badge_neutral_body: any; badge_neutral_icon: any; badge_neutral_text: any; bubble_text: any; bubble_bodyPrimary: any; bubble_bodyBrand: any; bubble_bodySuccess: any; bubble_bodyInfo: any; bubble_bodyWarning: any; bubble_bodyCritical: any; bubble_bodyNeutral: any; button_filled_primary_bodyNormal: any; button_filled_primary_bodyHover: any; button_filled_primary_bodyClick: any; button_filled_primary_text: any; button_filled_primary_icon: any; button_filled_constant_bodyNormal: any; button_filled_constant_bodyHover: any; button_filled_constant_bodyClick: any; button_filled_constant_text: any; button_filled_constant_icon: any; button_filled_brand_bodyNormal: any; button_filled_brand_bodyHover: any; button_filled_brand_bodyClick: any; button_filled_success_bodyNormal: any; button_filled_success_bodyHover: any; button_filled_success_bodyClick: any; button_filled_info_bodyNormal: any; button_filled_info_bodyHover: any; button_filled_info_bodyClick: any; button_filled_warning_bodyNormal: any; button_filled_warning_bodyHover: any; button_filled_warning_bodyClick: any; button_filled_critical_bodyNormal: any; button_filled_critical_bodyHover: any; button_filled_critical_bodyClick: any; button_filled_neutral_bodyNormal: any; button_filled_neutral_bodyHover: any; button_filled_neutral_bodyClick: any; button_filled_text: any; button_filled_icon: any; button_outlined_body: any; button_outlined_brand_borderNormal: any; button_outlined_brand_borderHover: any; button_outlined_brand_borderClick: any; button_outlined_brand_text: any; button_outlined_brand_icon: any; button_outlined_success_borderNormal: any; button_outlined_success_borderHover: any; button_outlined_success_borderClick: any; button_outlined_success_text: any; button_outlined_success_icon: any; button_outlined_info_borderNormal: any; button_outlined_info_borderHover: any; button_outlined_info_borderClick: any; button_outlined_info_text: any; button_outlined_info_icon: any; button_outlined_warning_borderNormal: any; button_outlined_warning_borderHover: any; button_outlined_warning_borderClick: any; button_outlined_warning_text: any; button_outlined_warning_icon: any; button_outlined_critical_borderNormal: any; button_outlined_critical_borderHover: any; button_outlined_critical_borderClick: any; button_outlined_critical_text: any; button_outlined_critical_icon: any; button_outlined_neutral_borderNormal: any; button_outlined_neutral_borderHover: any; button_outlined_neutral_borderClick: any; button_outlined_neutral_text: any; button_outlined_neutral_icon: any; button_transparent_bodyNormal: any; button_transparent_brand_bodyHover: any; button_transparent_brand_bodyClick: any; button_transparent_brand_text: any; button_transparent_brand_icon: any; button_transparent_success_bodyHover: any; button_transparent_success_bodyClick: any; button_transparent_success_text: any; button_transparent_success_icon: any; button_transparent_info_bodyHover: any; button_transparent_info_bodyClick: any; button_transparent_info_text: any; button_transparent_info_icon: any; button_transparent_warning_bodyHover: any; button_transparent_warning_bodyClick: any; button_transparent_warning_text: any; button_transparent_warning_icon: any; button_transparent_critical_bodyHover: any; button_transparent_critical_bodyClick: any; button_transparent_critical_text: any; button_transparent_critical_icon: any; button_transparent_neutral_bodyHover: any; button_transparent_neutral_bodyClick: any; button_transparent_neutral_text: any; button_transparent_neutral_icon: any; button_transparent_primary_bodyHover: any; button_transparent_primary_bodyClick: any; button_transparent_primary_text: any; button_transparent_primary_icon: any; button_tonned_brand_bodyNormal: any; button_tonned_brand_bodyHover: any; button_tonned_brand_bodyClick: any; button_tonned_brand_text: any; button_tonned_brand_icon: any; button_tonned_success_bodyNormal: any; button_tonned_success_bodyHover: any; button_tonned_success_bodyClick: any; button_tonned_success_text: any; button_tonned_success_icon: any; button_tonned_info_bodyNormal: any; button_tonned_info_bodyHover: any; button_tonned_info_bodyClick: any; button_tonned_info_text: any; button_tonned_info_icon: any; button_tonned_warning_bodyNormal: any; button_tonned_warning_bodyHover: any; button_tonned_warning_bodyClick: any; button_tonned_warning_text: any; button_tonned_warning_icon: any; button_tonned_critical_bodyNormal: any; button_tonned_critical_bodyHover: any; button_tonned_critical_bodyClick: any; button_tonned_critical_text: any; button_tonned_critical_icon: any; button_tonned_neutral_bodyNormal: any; button_tonned_neutral_bodyHover: any; button_tonned_neutral_bodyClick: any; button_tonned_neutral_text: any; button_tonned_neutral_icon: any; button_tonned_primary_bodyNormal: any; button_tonned_primary_bodyHover: any; button_tonned_primary_bodyClick: any; button_tonned_primary_text: any; button_tonned_primary_icon: any; button_text_primary_textNormal: any; button_text_primary_iconNormal: any; button_text_primary_textHover: any; button_text_primary_iconHover: any; button_text_primary_textClick: any; button_text_primary_iconClick: any; button_text_brand_textNormal: any; button_text_brand_textHover: any; button_text_brand_textClick: any; button_text_brand_iconNormal: any; button_text_brand_iconHover: any; button_text_brand_iconClick: any; button_text_success_textNormal: any; button_text_success_textHover: any; button_text_success_textClick: any; button_text_success_iconNormal: any; button_text_success_iconHover: any; button_text_success_iconClick: any; button_text_info_textNormal: any; button_text_info_textHover: any; button_text_info_textClick: any; button_text_info_iconNormal: any; button_text_info_iconHover: any; button_text_info_iconClick: any; button_text_warning_textNormal: any; button_text_warning_textHover: any; button_text_warning_textClick: any; button_text_warning_iconNormal: any; button_text_warning_iconHover: any; button_text_warning_iconClick: any; button_text_critical_textNormal: any; button_text_critical_textHover: any; button_text_critical_textClick: any; button_text_critical_iconNormal: any; button_text_critical_iconHover: any; button_text_critical_iconClick: any; button_text_neutral_textNormal: any; button_text_neutral_textHover: any; button_text_neutral_textClick: any; button_text_neutral_iconNormal: any; button_text_neutral_iconHover: any; button_text_neutral_iconClick: any; button_text_constant_textNormal: any; button_text_constant_textHover: any; button_text_constant_textClick: any; button_text_constant_iconNormal: any; button_text_constant_iconHover: any; button_text_constant_iconClick: any; divider_thin: any; divider_fat: any; input_body: any; input_bodyDisabled: any; input_borderNormal: any; input_borderHover: any; input_borderClick: any; input_borderActive: any; input_borderFilled: any; input_borderWarning: any; input_borderDisabled: any; input_borderReadOnly: any; input_textPlaceholder: any; input_textValue: any; input_textValueDisabled: any; input_textAdditional: any; input_textDescription: any; input_icon: any; input_iconDisabled: any; tab_counterBodyNormal: any; tab_counterText: any; tab_indicator: any; tab_off_text: any; tab_off_icon: any; tab_off_bodyNormal: any; tab_off_bodyHover: any; tab_off_bodyClick: any; tab_on_icon: any; tab_on_text: any; tab_on_bodyNormal: any; tab_on_bodyHover: any; tab_on_bodyClick: any; textField_textPlaceholder: any; textField_textLabel: any; textField_textDescription: any; textField_textOptional: any; textField_textWarning: any; toast_body: any; toast_title: any; toast_text: any; toast_description: any; toast_closeIcon: any; toast_brand_body: any; toast_brand_border: any; toast_brand_icon: any; toast_success_body: any; toast_success_border: any; toast_success_icon: any; toast_info_body: any; toast_info_border: any; toast_info_icon: any; toast_warning_body: any; toast_warning_border: any; toast_warning_icon: any; toast_critical_body: any; toast_critical_border: any; toast_critical_icon: any; toast_neutral_body: any; toast_neutral_border: any; toast_neutral_icon: any; steps_active_bodyNormal: any; steps_active_bodyHover: any; steps_active_bodyClick: any; steps_inactive_bodyNormal: any; steps_inactive_bodyHover: any; steps_inactive_bodyClick: any; suggest_off_text: any; suggest_off_icon: any; suggest_off_bodyNormal: any; suggest_off_bodyHover: any; suggest_off_bodyClick: any; suggest_off_borderNormal: any; suggest_off_borderHover: any; suggest_off_borderClick: any; suggest_on_text: any; suggest_on_icon: any; suggest_on_bodyNormal: any; suggest_on_bodyHover: any; suggest_on_bodyClick: any; suggest_on_borderNormal: any; suggest_on_borderHover: any; suggest_on_borderClick: any; userChoice_toggle: any; userChoice_toggleDisabled: any; userChoice_textValue: any; userChoice_textDescription: any; userChoice_textWarning: any; userChoice_textLabel: any; userChoice_off_body: any; userChoice_off_bodyNormal: any; userChoice_off_bodyHover: any; userChoice_off_bodyClick: any; userChoice_off_bodyDisabled: any; userChoice_off_bodyWarning: any; userChoice_off_borderNormal: any; userChoice_off_borderHover: any; userChoice_off_borderClick: any; userChoice_off_borderDisabled: any; userChoice_on_bodyNormal: any; userChoice_on_bodyHover: any; userChoice_on_bodyClick: any; userChoice_on_bodyDisabled: any; userChoice_on_bodyWarning: any; chips_filled_off_text: any; chips_filled_off_textDisabled: any; chips_filled_off_iconPrimary: any; chips_filled_off_iconSecondary: any; chips_filled_off_bodyNormal: any; chips_filled_off_bodyHover: any; chips_filled_off_bodyClick: any; chips_filled_off_bodyDisabled: any; chips_filled_on_text: any; chips_filled_on_textDisabled: any; chips_filled_on_iconPrimary: any; chips_filled_on_iconSecondary: any; chips_filled_on_bodyNormal: any; chips_filled_on_bodyHover: any; chips_filled_on_bodyClick: any; chips_filled_on_bodyDisabled: any; chips_outlined_off_text: any; chips_outlined_off_textDisabled: any; chips_outlined_off_iconPrimary: any; chips_outlined_off_iconSecondary: any; chips_outlined_off_bodyNormal: any; chips_outlined_off_bodyHover: any; chips_outlined_off_bodyClick: any; chips_outlined_off_bodyDisabled: any; chips_outlined_off_border: any; chips_outlined_on_text: any; chips_outlined_on_textDisabled: any; chips_outlined_on_iconPrimary: any; chips_outlined_on_iconSecondary: any; chips_outlined_on_bodyNormal: any; chips_outlined_on_bodyHover: any; chips_outlined_on_bodyClick: any; chips_outlined_on_bodyDisabled: any; chips_outlined_on_border: any; hint_body: any; hint_ground: any; hint_title: any; hint_description: any; hint_icon: any; tooltip_body: any; tooltip_text: any; venusOrange0: any; venusOrange50: any; venusOrange100: any; venusOrange200: any; venusOrange300: any; venusOrange400: any; venusOrange500: any; venusOrange600: any; venusOrange700: any; venusOrange800: any; venusOrange900: any; venusOrange950: any; venusOrange1000: any; andromedanLime0: any; andromedanLime50: any; andromedanLime100: any; andromedanLime200: any; andromedanLime300: any; andromedanLime400: any; andromedanLime500: any; andromedanLime600: any; andromedanLime700: any; andromedanLime800: any; andromedanLime900: any; andromedanLime950: any; andromedanLime1000: any; earthyTeal0: any; earthyTeal50: any; earthyTeal100: any; earthyTeal200: any; earthyTeal300: any; earthyTeal400: any; earthyTeal500: any; earthyTeal600: any; earthyTeal700: any; earthyTeal800: any; earthyTeal900: any; earthyTeal950: any; earthyTeal1000: any; uranianAqua0: any; uranianAqua50: any; uranianAqua100: any; uranianAqua200: any; uranianAqua300: any; uranianAqua400: any; uranianAqua500: any; uranianAqua600: any; uranianAqua700: any; uranianAqua800: any; uranianAqua900: any; uranianAqua950: any; uranianAqua1000: any; omegaBlue0: any; omegaBlue50: any; omegaBlue100: any; omegaBlue200: any; omegaBlue300: any; omegaBlue400: any; omegaBlue500: any; omegaBlue600: any; omegaBlue700: any; omegaBlue800: any; omegaBlue900: any; omegaBlue950: any; omegaBlue1000: any; galaxyPurple0: any; galaxyPurple50: any; galaxyPurple100: any; galaxyPurple200: any; galaxyPurple300: any; galaxyPurple400: any; galaxyPurple500: any; galaxyPurple600: any; galaxyPurple700: any; galaxyPurple800: any; galaxyPurple900: any; galaxyPurple950: any; galaxyPurple1000: any; martianRed0: any; martianRed50: any; martianRed100: any; martianRed200: any; martianRed300: any; martianRed400: any; martianRed500: any; martianRed600: any; martianRed700: any; martianRed800: any; martianRed900: any; martianRed950: any; martianRed1000: any; moonGray0: any; moonGray50: any; moonGray100: any; moonGray200: any; moonGray300: any; moonGray400: any; moonGray500: any; moonGray600: any; moonGray700: any; moonGray800: any; moonGray900: any; moonGray950: any; moonGray1000: any; titanGray0: any; titanGray50: any; titanGray100: any; titanGray200: any; titanGray300: any; titanGray400: any; titanGray500: any; titanGray600: any; titanGray700: any; titanGray800: any; titanGray900: any; titanGray950: any; titanGray1000: any; rheaGray0: any; rheaGray50: any; rheaGray100: any; rheaGray200: any; rheaGray300: any; rheaGray400: any; rheaGray500: any; rheaGray600: any; rheaGray700: any; rheaGray800: any; rheaGray900: any; rheaGray950: any; rheaGray1000: any; spaceGraphite0: any; spaceGraphite100: any; spaceGraphite200: any; spaceGraphite300: any; spaceGraphite400: any; spaceGraphite500: any; spaceGraphite600: any; spaceGraphite700: any; spaceGraphite800: any; spaceGraphite900: any; black: any; white: any; }; }
const uikitColors: { readonly DARK: { specialStatic: { primeBackground: string; primePressedButton: string; primeHoverButton: string; primePrimaryButton: string; softElectricBlue: string; bannerLightSecondary: string; bannerLightPrimary: string; bannerDarkSecondary: string; bannerDarkPrimary: string; bannerBlack: string; bannerWhite: string; softGray: string; softMallowPurple: string; softPurple: string; softPink: string; softRed: string; softPapaya: string; softYellow: string; softGreen: string; softTiffany: string; softSkyBlue: string; softNiceBlue: string; softBlue: string; gray: string; night: string; rainySky: string; fuchsiaDeep: string; fuchsia: string; violetDeep: string; violet: string; violetLight: string; orangeDeep: string; orange: string; orangeLight: string; yellow: string; tiffanyBlue: string; tiffanyDark: string; tiffanyDeep: string; tiffany: string; greenDeep: string; green: string; greenLight: string; blueDeep: string; blue: string; blueLight: string; }; specialInvert: { softElectricBlue: string; softGray: string; softMallowPurple: string; softPurple: string; softPink: string; softRed: string; softPapaya: string; softYellow: string; softGreen: string; softTiffany: string; softSkyBlue: string; softNiceBlue: string; softBlue: string; blueDark: string; gray: string; rainySky: string; fuchsiaDeep: string; fuchsia: string; violetDeep: string; violet: string; violetLight: string; orangeDeep: string; orange: string; orangeLight: string; yellow: string; tiffanyBlue: string; tiffanyDark: string; tiffanyDeep: string; tiffany: string; greenDeep: string; green: string; greenLight: string; blueDeep: string; blue: string; blueLight: string; }; background: { shadow: string; surfaceSuccess: string; surfaceWarn: string; surfaceDanger: string; inversion: string; cardHover: string; card: string; tertiaryHover: string; tertiary: string; header: string; celesteBlue: string; basic: string; page: string; secondary: string; primary: string; }; basic: { primaryLight: string; primary: string; disable: string; press: string; hover: string; tertiary: string; secondary: string; }; status: { pressDanger: string; hoverDanger: string; danger: string; pressSuccess: string; hoverSuccess: string; success: string; pressWarn: string; hoverWarn: string; warn: string; }; text: { staticBlack: string; staticWhite: string; inversion: string; tertiary: string; secondary: string; primary: string; }; }; readonly LIGHT: { specialStatic: { primeBackground: string; primePressedButton: string; primeHoverButton: string; primePrimaryButton: string; softElectricBlue: string; bannerLightSecondary: string; bannerLightPrimary: string; bannerDarkSecondary: string; bannerDarkPrimary: string; bannerBlack: string; bannerWhite: string; softGray: string; softMallowPurple: string; softPurple: string; softPink: string; softRed: string; softPapaya: string; softYellow: string; softGreen: string; softTiffany: string; softSkyBlue: string; softNiceBlue: string; softBlue: string; gray: string; night: string; rainySky: string; fuchsiaDeep: string; fuchsia: string; violetDeep: string; violet: string; violetLight: string; orangeDeep: string; orange: string; orangeLight: string; tiffanyBlue: string; tiffanyDark: string; tiffany: string; greenDeep: string; green: string; greenLight: string; blueDeep: string; blue: string; blueLight: string; }; specialInvert: { softElectricBlue: string; softGray: string; softMallowPurple: string; softPurple: string; softPink: string; softRed: string; softPapaya: string; softYellow: string; softGreen: string; softTiffany: string; softSkyBlue: string; softNiceBlue: string; softBlue: string; blueDark: string; gray: string; rainySky: string; fuchsiaDeep: string; fuchsia: string; violetDeep: string; violet: string; violetLight: string; orangeDeep: string; orange: string; orangeLight: string; yellow: string; tiffanyBlue: string; tiffanyDark: string; tiffanyDeep: string; tiffany: string; greenDeep: string; green: string; greenLight: string; blueDeep: string; blue: string; blueLight: string; }; background: { shadow: string; header: string; surfaceSuccess: string; surfaceWarn: string; surfaceDanger: string; inversion: string; cardHover: string; card: string; tertiaryHover: string; tertiary: string; celesteBlue: string; basic: string; page: string; secondary: string; primary: string; }; status: { pressDanger: string; hoverDanger: string; danger: string; pressSuccess: string; hoverSuccess: string; success: string; pressWarn: string; hoverWarn: string; warn: string; }; text: { staticBlack: string; staticWhite: string; inversion: string; tertiary: string; secondary: string; primary: string; }; basic: { disable: string; press: string; hover: string; tertiary: string; secondary: string; primaryLight: string; primary: string; }; }; }
type OmegaColors = typeof omegaColors;
type UikitColors = typeof uikitColors;
type ThemeServiceEvents =
  | {
      type: 'updateColors';
      payload: UikitColors['DARK'] | UikitColors['LIGHT'];
    }
  | {
      type: 'updateMode';
      payload: ThemeModes;
    };
class FingerprintOld {
constructor()
private static instance: FingerprintOld
private fingerprint: Fingerprint | FLFingerprint
static getInstance(): FingerprintOld
 getDeviceFingerprint(): Promise<string>
 getFullFingerprint(props?: { [key: string]: any }): Promise<string>
 getShortFingerprint(props?: { [key: string]: any }): Promise<string>
 startBackgroundCollect(): Promise<void>
}
class Fingerprint {
constructor(private config: Config)
/**
   * Истанс класса
   * @type {Fingerprint}
   * @private
   */
private static instance: Fingerprint
/**
   * Кэш для храниения фингерпринта и его времени создания
   * @type {Cache_1}
   * @private
   */
private cache: Cache_1
/**
   * Признак того, что инстанс проинициализирован
   * @type {Promise<boolean>}
   * @private
   */
private isInitiated: boolean | Promise<boolean>
/**
   * Переменная позволяет определить происходит ли сейчас обновление фингерпринта
   * @type {Promise<null> | null}
   * @private
   */
private isRefreshing: Promise<null> | null
/**
   * Функция для проверки валидности конфига, переданного при создании инстанса класса
   * @param {Config} config
   * @returns {boolean}
   */
static isValidConfig(config: Config): false | true
/**
   * Статичный метод, позволяющий получить инстанс Fingerprint
   * Принимает в себя необязательный параметр конфига, необходимый лишь при первичном запросе(создании) инстанса
   * Переданный конфиг проверяется на валидность
   * @return {Fingerprint}
   */
static getInstance(): Fingerprint
static getInstance(config: Config): Fingerprint
static getInstance(config?: Config): Fingerprint
/**
   * Метод для проверки необходимости запроса нативного мобильного фингепринта через WebView
   * @returns {boolean}
   * @private
   */
private isWebView(): boolean | "" | null
/**
   * Метод для загрузки скрипта библиотеки фингерпринта
   * @returns {Promise<boolean>}
   * @private
   */
private loadScript(): Promise<boolean>
/**
   * Метод для получения web фингерпринта из библиотеки, дополнительных параметров и трекера
   * @returns {Promise<string>} - результатом является строка в base64
   * @private
   */
private getWebFingerprint(): string
/**
   * Метод для сбоора дополнительных параметров фингерпринта
   * @returns {{osCpu: {duration: string, count: string, value: string}}}
   * @private
   */
private getWebAdditionalOptions(): { osCpu: { value: string; count: string; duration: string; }; }
/**
   * Метод для запроса нативного мобильного фингерпринта через postmessage
   * @returns {Promise<string>}
   * @private
   */
private getWebViewFingerprint(): Promise<string>
 get(): Promise<string>
}
type Cache_1 = {
  web: {
    timestamp: number;
    fp: string;
  };
  webView: {
    timestamp: number;
    fp: string;
  };
};
type Config = {
  /**
   * Настройки для скрипта sdk-web.min.js
   */
  fingerprintOptions: FingerprintOptions;
  /**
   * Инстанс WebViewAdapter
   */
  webViewService: WebViewAdapter;
  /**
   * Инстанс Tracker
   */
  tracker: Tracker;
};
type FingerprintOptions = {
  /**
   * возвращает JSON в отформатированном виде
   */
  debug?: boolean;
  /**
   * эта опция предназначена для включения/выключения параметров из результирующего JSON
   */
  excludes?: {
    [key: string]: boolean;
  };
  /**
   * настройка timeout для определения локального адреса пользователя
   */
  intip?: { timeout: number };
  /**
   * настройка timeout для определения fingerprint audio на устройстве пользователя
   */
  audio?: { timeout: number };
  /**
   * настройки для пинга по протоколу http/https
   */
  ping?: {
    timeout: number;
    sources: string[];
  };
  /**
   * настройки для пинга по протоколу WebSocket (RDP detection)
   */
  wsPing?: {
    timeout: number;
    sources: string[];
  };
};
class Tracker {
constructor(private coreSettings: CoreSettingsService)
/**
   * Инстанс класса
   * @type {Tracker}
   * @private
   */
private static instance: Tracker
/**
   * Массив с ошибками, возникшими при формировании трекера
   * @type {Array<string>}
   * @private
   */
private errors: string[]
/**
   * Кэш, чтобы вычислять трек id один раз за сессию
   * @type {TrackResult}
   * @private
   */
private cache: TrackResult
/**
   * Статичный метод, позволяющий получить инстанс Tracker
   * @returns {Tracker}
   */
static getInstance(coreSettings: CoreSettingsService): Tracker
private getBaseTracker(): Promise<TrackResult>
private getFLFTracker(): Promise<TrackResult>
/**
   * Метод для плучения трекера и массива возникших ошибок
   * @returns {Promise<TrackResult>}
   */
 get(): Promise<TrackResult>
/**
   * Метод для поиска id в хранилищах
   * @returns {Promise<Partial<{CacheApi: string | null | undefined, IndexDB: string | null | undefined, Cookie: string | null | undefined, ZombieCookie: string | null | undefined, LocalStorage: string | null | undefined, SessionStorage: string | null | undefined, CacheBrowser: string | null | undefined, HistoryApi: string | null | undefined}>>}
   * @private
   */
private getSavedIds(): Partial<{ LocalStorage: string | null | undefined; SessionStorage: string | null | undefined; HistoryApi: string | null | undefined; IndexDb: string | null | undefined; CacheApi: string | null | undefined; CacheBrowser: string | null | undefined; Cookie: string | null | undefined; ZombieCookie: string | null | undefined; }>
/**
   * Метод для сохранения id в хранилищах
   * @param {string} id
   * @returns {Promise<void>}
   * @private
   */
private saveToStorages(id: string): Promise<void>
private getFromLocalStorage(): string | null | undefined
private setToLocalStorage(id: string): void
private getFromSessionStorage(): string | null | undefined
private setToSessionStorage(id: string): void
private openIndexedDB(): Promise<IDBDatabase>
private getFromIndexedDB(): Promise<string | undefined>
private setToIndexedDB(id: string): Promise<void>
private getFromCacheApi(): Promise<string | undefined>
private setToCacheApi(id: string): Promise<void>
/**
   * Функция для генерации уникального идентификатора пользователя
   * @return {string}
   */
private generateId(): string
}
type TrackResult = {
  track: Track;
  errors: Array<string>;
};
type Track = {
  value: string;
  additionalTracks?: AdditionalTracks;
};
type AdditionalTracks = {
  [key in TrackNames]: string | null;
};
type TrackNames = (typeof tracks)[TrackKey];
const tracks: { readonly localStorage: "LocalStorage"; readonly sessionStorage: "SessionStorage"; readonly historyApi: "HistoryApi"; readonly indexDb: "IndexDb"; readonly cacheApi: "CacheApi"; readonly cacheBrowser: "CacheBrowser"; readonly cookie: "Cookie"; readonly zombieCookie: "ZombieCookie"; }
class FLFingerprint {
constructor(private config: Config_1)
private static instance: FLFingerprint
private isInitiated: Promise<boolean>
private cache: FLFingerprintCache
private isRefreshing: { 0: Promise<null> | null; 1: Promise<null> | null; }
private isSapphire: boolean
private isHybrid: boolean
static getInstance(config?: Config_1): FLFingerprint
private loadScript(): Promise<boolean>
private checkIsHybrid(): boolean
private isWebView(): boolean
private getLibFingerprint(type: FLF_TYPE): Promise<LibFingerprint>
private getWebAdditionalOptions(): { osCpu: { value: string; count: string; duration: string; }; } | { osCpu?: undefined; }
private getTracker(): Promise<{ track: Track; } | { track?: undefined; }>
private encodeFp(fp: FingerprintObject): string
private getFromCache(type: FLF_TYPE): string | undefined
private requestWebFingerprint(type: FLF_TYPE): Promise<string>
private getWebFingerprint(type: FLF_TYPE, isBackground?: any): Promise<string>
private requestHybridFingerprint(type: FLF_TYPE): Promise<string>
private requestSapphireFingerprint(type: FLF_TYPE): Promise<string>
private getWebViewFingerprint(type: FLF_TYPE, isBackground?: any): Promise<string>
 startCollect(): Promise<void>
private startBackgroundRefreshing(): undefined
 getFullFingerprint(isBackground?: any): Promise<string>
 getShortFingerprint(isBackground?: any): Promise<string>
}
type FLFingerprintCache = {
  [key in FLF_TYPE]: string | null;
};
enum FLF_TYPE {
  FULL,
  SHORT,
}
type Config_1 = {
  coreSettings: CoreSettingsService;
  webViewService: WebViewAdapter;
  tracker: Tracker;
};
type FingerprintObject = {
  track?: Track;
  osCpu?: { value: string; count: string; duration: string };
} & LibFingerprint;
type LibFingerprint = { [key: string]: any };
class TechMetricsService {
constructor()
private static instance: TechMetricsService
/**
   * Массив метрик, ожидающих отправки на бэк
   * @type {Stack_1}
   * @private
   */
private stack: Stack_1
/**
   * Массив имен уже отправленных метрик
   * @type {Array<Metric["name"]>}
   * @private
   */
private sentMetricsNamesArray: string[]
/**
   * Тег платформы, домешивается к любой отправляемой метрике автоматически
   * @type {PlatformTag}
   * @private
   */
private platformTag: PlatformTag
private observable: IObservable<[TechMetricsEvent]>
private config: Config_2
private mode: WorkMode
/**
   * Счетчик количества неудачных запросов к бэкенду (максимальное число перезапросов)
   * @type {number}
   * @private
   */
private sendRetryCout: number
private idleCallbackId: number
private unsubscribe: () => void
/**
   * Публичное поле, позволяющее проверить инициализированн ли инстанс
   * @type {boolean}
   */
isInitiated: boolean
/**
   * Статичный метод, позволяющий получить инстанс TechMetricsService
   * @returns {TechMetricsService}
   */
static getInstance(): TechMetricsService
/**
   * Возвращает текущий режим работы
   * @returns {WorkMode}
   */
get currentMode(): WorkMode
/**
   * Метод инициализации инстанса сервиса. Осуществляет проверку переданного конфига. Препятствует повторной инициализации
   * @param {Config_2} config - в случае передачи невалидного конфига будет выброшена ошибка.
   */
 init(config: Config_2): undefined
/**
   * Метод для изменения режима работы
   * @param {WorkMode} mode - режим работы
   */
 changeWorkMode(mode: WorkMode): void
/**
   * Валидация переданного при инициализации конфига
   * @param {Config_2} config
   * @returns {false | 0 | boolean}
   * @private
   */
private isValidConfig(config: Config_2): boolean | 0
/**
   * Метод для добавления метрики в стек, отправка осуществляется автоматически в режиме active.
   * Отправка может осуществляться с задержкой.
   * @param {Metric} metrics - метрика или массив метрик
   */
private add(metrics: Metric): void
private add(metrics: Array<Metric>): void
private add(metrics: Metric | Array<Metric>): void
/**
   * Метод для отправки собранных метрик на сервер. Отправка осуществляется во время простоя браузера.
   * Если передан параметр force = true, то отправка осуществляется немедленно, без requestIdleCallback.
   * В случае неудачной отпрвки метрики не удаляются из стека.
   * Метод модифицирует sendRetryCout - максимальное число перезапросов при ошибке
   * @param {boolean} force
   * @private
   */
private send(force?: any): undefined
/**
   * Метод для определения тега платформы
   * @returns {Value | "Web_Mobile_iOS" | "Web_Mobile_Android" | "Web_Desktop" | "Hybrid_iOS" | "Hybrid_Android" | "Luna_Android"}
   * @private
   */
private getPlatformTag(): "Luna_iOS" | "Luna_Android" | "Hybrid_iOS" | "Hybrid_Android" | "PWA_Android" | "PWA_iOS" | "Web_Mobile_Android" | "Web_Mobile_iOS" | "Web_Desktop"
/**
   * Метод для установки начальной метки для вычисления дельты. Только для метрик типа TimerMetric
   * @param {MarkId} id - уникальный идентификатор метки, строка вида рис_субо_название/описание, например 1488_webcore1_load_main_page
   */
 markStart(id: MarkId): void
/**
   * Метод для установки конечной метки для вычисления дельты и отправки метрики;
   * @param {Omit<TimerMetric, "value">} metric - объект с параметрами технической метрики,
   * для вычисления дельты TimerMetric значение value передавать не нужно, разница между конечной и стартовой метрикой будет рассчитана автоматически по id
   * @param {MarkId} id - идентификатор метки (должен совпадать с id стартовой метки, если не передан startId)
   * @param {MarkId} startId - необязательный параметр, позволяет вручную указать id стартовой метрики
   */
 markEnd(metric: Omit<TimerMetric, 'value'>, id: MarkId, startId?: MarkId): void
/**
   * Отправка метрики, не требующая вычисления дельты
   * @param {Metric} metric - метрика для отправки
   */
 mark(metric: Metric): void
}
type Metric = TimerMetric | GaugeMetric | OtherMetric;
type TimerMetric = {
  type: typeof METRIC_TYPE.TIMER;
  value: number;
} & BasicMetric;
const METRIC_TYPE: { readonly TIMER: "TIMER"; readonly GAUGE: "GAUGE"; readonly OTHER: "OTHER"; }
type BasicMetric = {
  name: string;
  tags?: Record<string, string>;
};
type GaugeMetric = {
  type: typeof METRIC_TYPE.GAUGE;
  value: number;
} & BasicMetric;
type OtherMetric = {
  type: typeof METRIC_TYPE.OTHER;
  value: { [key: string]: number };
} & BasicMetric;
type Stack_1 = Array<Metric>;
type PlatformTag = (typeof PLATFORM_TAG)[keyof typeof PLATFORM_TAG];
const PLATFORM_TAG: { readonly LUNA_ANDROID: "Luna_Android"; readonly LUNA_IOS: "Luna_iOS"; readonly HYBRID_ANDROID: "Hybrid_Android"; readonly HYBRID_IOS: "Hybrid_iOS"; readonly PWA_ANDROID: "PWA_Android"; readonly PWA_IOS: "PWA_iOS"; readonly WEB_MOBILE_IOS: "Web_Mobile_iOS"; readonly WEB_MOBILE_ANDROID: "Web_Mobile_Android"; readonly WEB_DESKTOP: "Web_Desktop"; }
type Config_2 = {
  httpClient: HttpClient;
  idleTimeout?: number;
  sendDelay?: number;
};
type WorkMode = (typeof WORK_MODE)[keyof typeof WORK_MODE];
/**
 * `silent` - режим работы "в фоне", то есть метрики добвляются в стек для хранения, но не отправляются на сервер.
 * Инициализация инстанса сервиса производится именно в `silent` режиме.
 *
 * `active`- режим работы при котором метрики агрегируются и отправляются на сервер через `n` секунд (по умолчанию `n = 15`)
 * после добавления новой метрики в момент простоя браузера (если поддерживается). При переключении на режим ` active ` производится первоначальная
 * форсированная отправка накопленных метрик без дополнительных задержек.
 *
 * `off` - режим в которым не производится сбор и отправка метрик. При переключении в данный режим производятся все
 * необходимые приготовления для остановки работы сервиса (`cancelIdleCallback`, `clearTimeout` и тд)
 * @type {{silent: "silent", active: "active", off: "off"}}
 */
const WORK_MODE: { readonly SILENT: "silent"; readonly ACTIVE: "active"; readonly OFF: "off"; }
type MarkId = `${Ris}${Separator}${Subo}${Separator}${MarkName}`;
type Ris = number;
type Separator = '_';
type Subo = string;
type MarkName = string;
const NavBarService: NavBarServiceConstructor
type NavBarServiceConstructor = {
  new (state?: Partial<NavBarStateType>): INavBarService<NavBarStateType, WritableNavBarStateType> & NavBarStateType;
};
class FallbacksService {
constructor(private importMF: MFLoader['importMF'])
private fallbacksMap: any
 load(): Promise<void>
getFallback(key: FallbackKeys, usesDefaultFallback?: any): React.JSX.Element | null | any
getErrorBoundary(mfName: string, key?: ErrorBoundaryKeys): ErrorBoundaryConfigMap
}
type FallbacksMap = typeof import('mf_1488_fallbacks/fallbacksMap');
class NativeSettingsService {
constructor(private config: Config_3)
private static instance: NativeSettingsService
private _features: AppFeatures
static getInstance(config: Config_3): NativeSettingsService
private isValidVersion(): false | boolean
 request(): undefined
get features(): AppFeatures
}
type AppFeatures = {
  [key: string]: Record<string, boolean> | boolean;
};
type Config_3 = {
  coreSettings: CoreSettingsService;
  webViewService: WebViewAdapter;
};
class SSEConnector {
constructor(private readonly authService: AuthService)
private retryCount: number
private reconnectTimeoutId: number
private isReconnecting: boolean
private isConnected: boolean
private backendUrl: string
private eventSource: XHREventSource
private get connectionEstablished(): boolean
protected reconnect(): void
private openListener: () => void
private messageListener: (event: Event) => void
private errorListener: (event: Event) => void
connect(options: { token: string; url: string }): undefined
dispose(): void
}
class XHREventSource extends EventTarget implements Omit<EventSource, 'removeEventListener'> {
constructor(url: string, private config?: IXHRSSEConfig)
readonly CLOSED: 2
readonly CONNECTING: 0
readonly OPEN: 1
readonly withCredentials: boolean
private readyStateInternal: number
readonly url: string
get readyState(): number
private lastEventId: string
private reconnectionTime: number
private responseTextCursor: number
private eventTypeBuffer: string
private idBuffer: string
private dataBuffer: string
private canReconnect: boolean
onerror: (this: EventSource, ev: Event) => void
onmessage: (this: EventSource, ev: MessageEvent<any>) => void
onopen: (this: EventSource, ev: Event) => void
private xhr: XMLHttpRequest | undefined
addEventListener<K extends keyof EventSourceEventMap>(type: K, listener: (this: EventSource, ev: EventSourceEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void
private announceConnection(): void
private connect(url?: string): void
private processXHRStatus(xhr: XMLHttpRequest): void
private handleRedirection(xhr: XMLHttpRequest): void
private setHeaders(xhr: XMLHttpRequest): void
private dispatchMessageEvent(origin?: string): undefined
private handleConnection(xhr: XMLHttpRequest): void
private failConnection(xhr: XMLHttpRequest, isSilent?: any): void
private interpretStream(xhr: XMLHttpRequest): undefined
private fieldProcessingMap: Record<SSEFields, (payload: string) => void>
private reestablishConnection(): undefined
close(): void
}
type IXHRSSEConfig = EventSourceInit & {
  headers?: Record<string, string>;
};
const enum SSEFields {
  EVENT = 'event',
  DATA = 'data',
  ID = 'id',
  RETRY = 'retry',
}
interface AuthService {
  isAuthorized: boolean;
  authToken: AuthToken;
  decodedIdToken: any;
  session: Session;
  partnerUrl: PartnerUrl;

  refreshTokenState: RefreshTokenState;

  logout(reason?: string): Promise<void>;

  exchangeWebViewToken(): Promise<void>;

  refreshToken(): Promise<void>;
}
type AuthToken = {
  idToken: string;
  accessTokenEpa?: string;
};
type Session = {
  isInitiated: boolean;
  init: (config: VtbIdSessionConfig) => void;
  subscribe: (fn: Observer<[Events]>) => () => void;
};
type PartnerUrl = {
  isPartnerAuth: boolean;
  url: string;
};
type RefreshTokenState = {
  addToQueue: ({ resolve, reject }: RequestsQueueItem) => void;
  resolveQueue: (token?: string) => void;
  getIsRefreshing: () => boolean;
  getIdToken: () => Promise<string | undefined>;
};
type ServiceToken<Descriptor extends ServiceContainerDescriptor = ServiceContainerDescriptor> = Exclude<
  KeyOf<Descriptor>,
  symbol | number
>;
type ServiceInstance<
  Token extends ServiceToken<Descriptor>,
  Descriptor extends ServiceContainerDescriptor = ServiceContainerDescriptor,
> = Descriptor[Token] extends abstract new (...args: any[]) => infer R ? R : Descriptor[Token];
class ServiceContainer<Descriptor extends ServiceContainerDescriptor = ServiceContainerDescriptor> {
constructor({ resolver }: ServiceContainerOptions)
private readonly resolver: Resolver
getClass<Token extends ServiceToken<Descriptor>>(token: Token): ConstructorType<Descriptor[Token]>
getService<Token extends ServiceToken<Descriptor>>(token: Token): ServiceInstance<Token, Descriptor>
}
class Resolver {
constructor(options?: ResolverOptions)
private instances: Map<any, unknown>
private interceptors: Interceptors_1 | undefined
private serviceWatcher<Token extends ServiceToken>(token: Token, instance: ServiceInstance<Token>): ServiceInstance<Token>
resolve<Token extends ServiceToken>(token: Token): ServiceInstance<Token>
override<Token extends ServiceToken>(descriptor: ServiceDescriptor<Token>): void
register<Token extends ServiceToken>(descriptor: ServiceDescriptor<Token>): void
}
class Interceptors_1 {
constructor()
private beforeResolutionInterceptors: Set<InterceptorBeforeResolutionCallback<any>>
private afterResolutionInterceptors: Set<InterceptorAfterResolutionCallback<any>>
private expressionInterceptors: Set<InterceptorExpressionCallback<any>>
executeBeforeResolutionInterceptors<Token extends ServiceToken>(params: InterceptorBeforeResolutionParams<Token>): void
executeAfterResolutionInterceptors<Token extends ServiceToken>(params: InterceptorAfterResolutionParams<Token>): void
executeExpressionInterceptors<Token extends ServiceToken>(params: InterceptorExpressionParams<Token>, stackError: string): void
registerBeforeResolutionInterceptor<Token extends ServiceToken>(cb: InterceptorBeforeResolutionCallback<Token>, options?: InterceptorOptions_1): () => void
registerAfterResolutionInterceptor<Token extends ServiceToken>(cb: InterceptorAfterResolutionCallback<Token>, options?: InterceptorOptions_1): () => void
registerExpressionInterceptor<Token extends ServiceToken>(cb: InterceptorExpressionCallback<Token>, options?: InterceptorOptions_1): () => void
}
type InterceptorBeforeResolutionCallback<Token extends ServiceToken> = (
  params: InterceptorBeforeResolutionParams<Token>,
) => void;
type InterceptorBeforeResolutionParams<Token extends ServiceToken> = {
  token: Token;
};
type InterceptorAfterResolutionCallback<Token extends ServiceToken> = (
  params: InterceptorAfterResolutionParams<Token>,
) => void;
type InterceptorAfterResolutionParams<Token extends ServiceToken> = {
  token: Token;
  instance: ServiceInstance<Token>;
};
type InterceptorExpressionCallback<Token extends ServiceToken> = (
  params: InterceptorExpressionParams<Token>,
  stackError: string,
) => void;
type InterceptorExpressionParams<Token extends ServiceToken> = {
  token: Token;
  instance: ServiceInstance<Token>;
  expression: Expression;
};
type Expression = {
  kind: SyntaxKind;
  name: string;
};
enum SyntaxKind {
  PropertyAccessExpression = 0,
  CallOrNewExpression = 1,
}
type InterceptorOptions_1 = { once: boolean };
type ResolverOptions = {
  // Строгая аннотация для элементов списка в массиве
  descriptors?: { [key in ServiceToken]: ServiceDescriptor<key> }[ServiceToken][];
  interceptors?: Interceptors_1;
};
type ServiceDescriptor<
  Token extends ServiceToken<Descriptor>,
  Descriptor extends ServiceContainerDescriptor = ServiceContainerDescriptor,
> = {
  instance: ServiceInstance<Token, Descriptor>;
  token: Token;
};
type ServiceContainerOptions = {
  readonly resolver: Resolver;
};
const FingerprintScript: unknown
}
declare module "mf_1488_core/MFLoader" {
type ImportPath = `${string}/${string}/${string}`;
interface ImportRemoteOptions {
  url: RemoteUrl;
  name: string;
  module: string;
  /** Название входного файла в микрофронт, по умолчанию - remoteEntry.js */
  remoteEntryFileName?: string;
  /**
   * Флаг указывающий на необходимую загрузку runtimeChunk.
   *
   * Можно выставить true, для похода в сеть за файлом `runtime.js` вашего микрофронта, или же объект с полем filename для указания названия runtimeChunk.
   *
   * {@link https://webpack.js.org/configuration/optimization/#optimizationruntimechunk} */
  runtimeChunk?:
    | boolean
    | {
        /** Название runtimeChunk микрофронта, по умолчанию - runtime.js */
        filename: string;
      };
  /** "Прогрев кеша" для remoteEntryFileName и runtimeChunk */
  bustCache?: boolean;
}
type RemoteUrl = string | (() => Promise<string>);
/** Динамический импорт для микрофронтенд модулей
 *
 * Пример использования:
 * @example React Component
 * const App = lazyDeferred(() =>
 *   importMF<typeof import('mf_example/App')>('scope/mf_example/App', {
 *     runtimeChunk: true,
 *   }).then((m) => ({ default: m.App })),
 * );
 *
 * export const RemoteComponent = ({ children }: PropsWithChildren<unknown>) => {
 *   return (
 *     <ErrorBoundary FallbackComponent={ErrorFallback}>
 *       <Suspense fallback={<Fallback />}>
 *          <App>{children}</App>
 *        </Suspense>
 *     </ErrorBoundary>
 *   );
 * };
 *
 * @example JS
 * const handleBusinessLogic = async (status) => {
 *   if (status === 'pay') {
 *     try {
 *       const payModule = await importMF('scope/mf_example_1/pay')
 *
 *       payModule(status)
 *     } catch(error) {
 *       console.error(error)
 *     }
 *   }
 *
 *   if (status === 'update') {
 *    try {
 *       const updateModule = await importMF('scope/mf_example_2/update')
 *
 *       updateModule(status)
 *     } catch(error) {
 *       console.error(error)
 *     }
 *   }
 * }
 *
 * @example TS - Для типизации требуемого модуля используйте дженерик
 * importMF<typeof import('mf_example/module')>('scope/mf_example/module')
 *
 * @param {ImportPath} importPath - Путь до микрофронта из 3 составляющих скоуп/название/модуль (platform/mf_1488_host/HttpClient)
 * @param {LoadMFOptions} options - Набор опций для импорта
 * */
const importMF: <M = unknown>(importPath: ImportPath, options?: LoadMFOptions) => Promise<M>
export type LoadMFOptions = Omit<ImportRemoteOptions, 'url' | 'module' | 'name'>;
}
declare module "mf_1488_core/ManifestService" {
/**
 * Инструмент для получения манифестов микрофронтенд приложений
 * @example
 * manifest.getScope('platform') // получение всех настроек в скоупе
 * manifest.getUrl('platform', 'mf_1488_admin_panel') // получение урла микрофронта
 * manifest.isMicrofrontendEnabled('platform', 'mf_1488_admin_panel') // получение состояния отображения микрофронта
 * */
class Manifest {
constructor()
/**
   * Получение всех конфигов по имени настройки из core-setting-ов
   * @param {string} scope - название настройки в core-settings без префикса mf_settings_
   * */
public getScope(scope: string): { [x: string]: string; } & { [key: string]: string; }
/**
   * Получение урла микрофронта из скоупа
   * @param {string} scope - название настройки в core-settings без префикса mf_settings_
   * @param {string} name - название микрофронта
   * */
public getUrl(scope: string, name: string): string
/**
   * Получение состояния отображения микрофронта
   * @param {string} scope - название настройки в core-settings без префикса mf_settings_
   * @param {string} name - название микрофронта
   * */
public isMicrofrontendEnabled(scope: string, name: string): boolean
}
const coreSettingsService: CoreSettingsService<string>
class CoreSettingsService<V extends CoreSetting = CoreSetting> extends SettingsBase<V> {
constructor(storageKey: string)
serviceName: string
static instance: CoreSettingsService<string>
static getInstance(storageKey: string): CoreSettingsService<string>
filter(groupName: string): boolean
}
type CoreSetting = string;
class SettingsBase<V extends string> extends ObservableMap<string, Record<string, V>> {
constructor(private _storageKey: string)
get storageKey(): string
mergeCachedSettings(settings: Settings<V>): void
getSettingFromLocalStorage(groupName: string, settingName: string): V
setSettingToLocalStorage(groupName: string, settingName: string, value: V): void
removeSettingFromLocalStorage(groupName: string, settingName: string): void
getAllCachedSettings(): [string, Record<string, V>][]
get(groupName: string): { [x: string]: V; } & { [key: string]: V; }
}
class ObservableMap<K = any, V = any> extends Map<K, V> {
constructor(entries?: [K, V][] | null)
private subject: IObservable<[ObservableMapEvent<K, V>]>
private readonly updateEventInstance: UpdateEventInstance<any, any>
createEvent(type: ObservableMapEvent['type'], key?: K, value?: V): DefaultEvent<K, V>
set(key: K, value: V): this
delete(key: K): false | boolean
clear(): undefined
toJSON(): [K, V][]
toString(): string
fromString(data: string): void | undefined
private merge(newMap: Map<K, V>): void
subscribe(fn: EventFunction<K, V>, deps?: K[]): () => void
unsubscribe(fn: (event: ObservableMapEvent<K, V>) => void): void
track(fn: EventFunction<K, V>): { get: (name: K) => V | undefined; unsubscribe: () => void; reset: () => void; }
}
interface IObservable<T extends [...any]> {
  subscribe(fn: Observer<T>): () => void;
  unsubscribe(fn: Observer<T>): void;
  unsubscribeAll(): void;
  emit(...args: T): void;
}
type Observer<T extends [...any]> = {
  (...args: T): void;
  comparator?: (...args: T) => boolean;
};
class UpdateEventInstance<K extends string = any, V = any> {
constructor(private subject: IObservable<any[]>)
private valuesStack: Partial<Record<K, V>>
readonly debounce: (this: UpdateEventInstance<any, any>) => void
private createCallback(): (this: UpdateEventInstance) => void
private createEvent(): UpdateEvent
private addValue(key: K, value: V): void
send(key: K, value: V): void
}
type UpdateEvent<V extends Record<string, any> = Record<string, any>> = {
  type: 'update';
  values: V;
};
type ObservableMapEvent<K = any, V = any> = DefaultEvent<K, V> | UpdateEvent;
type DefaultEvent<K = any, V = any> = SetEvent<K, V> | DeleteEvent<K, V> | ClearEvent<K>;
type SetEvent<K, V> = {
  key: K;
  type: 'set';
  oldValue: V | undefined;
  value: V;
};
type DeleteEvent<K, V> = {
  key: K;
  type: 'delete';
  oldValue: V | undefined;
};
type ClearEvent<K> = {
  keys: Set<K>;
  type: 'clear';
};
type EventFunction<K, V> = {
  (event: ObservableMapEvent<K, V>): void;
  comparator?: (event: ObservableMapEvent<K, V>) => boolean;
};
type Settings<V extends string> = {
  [key: string]: {
    [key: string]: V;
  };
};
const manifest: Manifest
}
declare module "mf_1488_core/ModalsService" {
class ModalsService extends Observable<ModalItem[]> {
constructor()
private queue: Map<string, ModalItem>
private isInQueue(modalId: ModalId): boolean
private a11yFocusOnAnchor(modalItem: ModalItem): void
get queueValues(): ModalItem[]
get queueIds(): string[]
get isEmpty(): boolean
openModal<I extends ModalItem>(modalItem: I): void
closeModal(modalId?: ModalId): void
clearQueue(): void
}
const Observable: ObservableConstructor
type ObservableConstructor = {
  new <T1>(): IObservable<[T1]>;
  new <T1, T2>(): IObservable<[T1, T2]>;
  new <T1, T2, T3>(): IObservable<[T1, T2, T3]>;
  readonly prototype: IObservable<any>;
};
interface IObservable<T extends [...any]> {
  subscribe(fn: Observer<T>): () => void;
  unsubscribe(fn: Observer<T>): void;
  unsubscribeAll(): void;
  emit(...args: T): void;
}
type Observer<T extends [...any]> = {
  (...args: T): void;
  comparator?: (...args: T) => boolean;
};
type ModalA11Y = {
  /** Ссылка на элемент, для фокуса при закрытии модального окна */
  anchorAfterClose?: HTMLElement | null;
};
/** @deprecated */
const useModals: () => { modals: ModalItem[]; isEmptyQueue: boolean; clear: () => void; currentModal: ModalItem; open: <I extends ModalItem>(modalItem: I) => void; create: <I extends ModalItem>(modalItem: I) => void; close: (modalId?: string | undefined) => void; }
const modalsService: ModalsService
const Modals: () => React.JSX.Element
const ModalCreate: React.MemoExoticComponent<({ id, children }: ModalCreateProps) => React.JSX.Element | null>
const PORTAL_ID: "host-modals-portal"
export type ModalItem = MountedModalItem | CreateModalItem;
export type CreateModalItem = {
  a11y?: ModalA11Y;
  /** Уникальный идентификатор */
  id: ModalId;
  element: import('react').ReactElement;
};
export type MountedModalItem<D = unknown> = {
  a11y?: ModalA11Y;
  /** Уникальный идентификатор */
  id: ModalId;
  data?: D;
};
export type ModalCreateProps = {
  /** Уникальный идентификатор */
  id: string;
  children: (<D = unknown>(data: D) => import('react').ReactNode) | import('react').ReactNode;
};
export type ModalId = string;
}
declare module "mf_1488_core/HcmsService" {
class HcmsService implements IHcmsService {
constructor({ httpInstance, persistStorageKey, queryClientConfig }: ConstructorProps)
private readonly http: HttpClient
private readonly queryClient: import('react-query').QueryClient
private readonly persistStorageKey: string | undefined
private readonly relativePathRegex: RegExp
private readonly idKey: string
public readonly hcmsUrl: string
private createHCMSUrl(project: string, model: string, itemId?: string): string
private replaceHCMSHostTemplate(link: string): string
private changeRelativePaths<Data>(data: Data): Data
private fetchHCMSContent<Content>(project: string, model: string, itemId?: string): Promise<Content>
private getKey(project: string, model: string, itemId?: string): string[] | undefined
dehydrateQueryClient(): void
 getContent<Content = any, Error = any>({
    project,
    model,
    itemId,
    cacheOptions,
  }: GetContentProps<Content, Error>): Promise<Content>
resetContent({ project, model, itemId, filters, options }: ResetContentProps): Promise<void>
removeContent({ project, model, itemId, filters }: ResetContentProps): void
}
interface IHcmsService {
  getContent: <Content, Error>(props: GetContentProps<Content, Error>) => Promise<Content>;
  dehydrateQueryClient: () => void;
  resetContent(props: ResetContentProps): Promise<void>;
  removeContent(props: RemoveContentProps): void;
}
type GetContentProps<Content, Error> = KeyProps & {
  cacheOptions?: import('react-query').FetchQueryOptions<Content, Error, Content>;
};
type KeyProps = {
  project: string;
  model: string;
  itemId?: string;
};
type ResetContentProps = KeyProps & {
  filters?: import('react-query/types/core/utils').QueryFilters;
  options?: import('react-query/types/core/types').ResetOptions;
};
type RemoveContentProps = KeyProps & {
  filters?: import('react-query/types/core/utils').QueryFilters;
};
class HttpClient implements HttpInstance {
constructor(config?: HttpRequestConfig)
protected readonly instance: Axios
public defaults: HttpDefaults
/**
   * Метод для регистрации интерцептора на стадии Request
   * @param {any} onFulfilled - функция обработки успешного результата
   * @param {any} onRejected - функция обработки ошибки
   * @returns {InterceptorIdRequest} - числовой id интерсептора
   */
public registerRequestInterceptor({
    onFulfilled,
    onRejected,
  }: InterceptorOptions<HttpInternalRequestConfig>): InterceptorIdRequest
/**
   * Метод для регистрации интерцептора на стадии Response
   * @param {any} onFulfilled - функция обработки успешного результата
   * @param {any} onRejected -  функция обработки ошибки
   * @returns {InterceptorIdResponse} - числовой id интерсептора
   */
public registerResponseInterceptor({
    onFulfilled,
    onRejected,
  }: InterceptorOptions<HttpResponse>): InterceptorIdResponse
/**
   * Метод для удаления Request интерцептора из цепочки обработчиков по id
   * @param {InterceptorIdRequest} interceptorId
   */
public unregisterRequestInterceptor(interceptorId: InterceptorIdRequest): void
/**
   * Метод для удаления Response интерцептора из цепочки обработчиков по id
   * @param {InterceptorIdRequest} interceptorId
   */
public unregisterResponseInterceptor(interceptorId: InterceptorIdResponse): void
/**
   * Метод для удаления всех интерцепторов
   */
public unregisterAllInterceptors(): void
/**
   * Метод позволяет создать валидный uri исходя из переданных в config параметров (url, params и тд)
   * @param {HttpRequestConfig} config
   * @returns {string}
   */
getUri(config?: HttpRequestConfig): string
request<T = any, R = HttpResponse<T>, D = any>(config: HttpRequestConfig<D>): Promise<R>
options<T = any, R = HttpResponse<T>, D = any>(url: string, config?: HttpRequestConfig<D>): Promise<R>
get<T = any, R = HttpResponse<T>, D = any>(url: string, config?: HttpRequestConfig<D>): Promise<R>
head<T = any, R = HttpResponse<T>, D = any>(url: string, config?: HttpRequestConfig<D>): Promise<R>
patch<T = any, R = HttpResponse<T>, D = any>(url: string, data?: D, config?: HttpRequestConfig<D>): Promise<R>
post<T = any, R = HttpResponse<T>, D = any>(url: string, data?: D, config?: HttpRequestConfig<D>): Promise<R>
put<T = any, R = HttpResponse<T>, D = any>(url: string, data?: D, config?: HttpRequestConfig<D>): Promise<R>
delete<T = any, R = HttpResponse<T>, D = any>(url: string, config?: HttpRequestConfig<D>): Promise<R>
patchForm<T = any, R = HttpResponse<T>, D = any>(url: string, data: D | undefined, config: HttpRequestConfig<D> | undefined): Promise<R>
postForm<T = any, R = HttpResponse<T>, D = any>(url: string, data: D | undefined, config: HttpRequestConfig<D> | undefined): Promise<R>
putForm<T = any, R = HttpResponse<T>, D = any>(url: string, data: D | undefined, config: HttpRequestConfig<D> | undefined): Promise<R>
}
interface HttpInstance extends Omit<Axios, 'interceptors'> {
  registerRequestInterceptor: UseInterceptor<HttpInternalRequestConfig>;
  registerResponseInterceptor: UseInterceptor<HttpResponse>;
}
interface UseInterceptor<V> {
  (options: InterceptorOptions<V>): number;
}
type InterceptorOptions<V> = { onFulfilled?: FulfilledCallback<V>; onRejected?: RejectedCallback };
interface FulfilledCallback<T> {
  (value: T): T | Promise<T>;
}
interface RejectedCallback<E = any, R = any> {
  (error: E): R;
}
type HttpInternalRequestConfig<D = any> = import('axios').InternalAxiosRequestConfig<D>;
type HttpResponse<T = any, D = any> = import('axios').AxiosResponse<T, D>;
type HttpDefaults = import('axios').AxiosDefaults;
type HttpRequestConfig<D = any> = import('axios').AxiosRequestConfig<D>;
type InterceptorIdRequest = InterceptorId<'request'>;
type InterceptorId<T extends keyof Interceptors> = ReturnType<Interceptors[T]['use']>;
type Interceptors = Axios['interceptors'];
type InterceptorIdResponse = InterceptorId<'response'>;
type ConstructorProps = {
  httpInstance: HttpClient;
  queryClientConfig?: QueryClientConfig;
  persistStorageKey?: string;
};
type QueryClientConfig = {
  queryCache?: import('react-query/types/core/queryCache').QueryCache;
  mutationCache?: import('react-query/types/core/mutationCache').MutationCache;
  defaultOptions?: import('react-query/types/core/types').DefaultOptions;
};
type ResultType<Content, Error> = {
  isLoading: boolean;
  isError: boolean;
  isSuccess: boolean;
  error: Error | null;
  content: Content | null;
};
const hcmsService: HcmsService
const useHCMSContent: <Content = any, Error = any>({ project, model, id, cacheOptions, }: { project: string; model?: string | undefined; id?: string | undefined; cacheOptions?: import('react-query').FetchQueryOptions<Content, Error, Content, import("react-query/types").QueryKey> | undefined; }) => ResultType<Content, Error>
/** Хук запускающий слушатель событий beforeunload для дегидратации состояния hcms сервиса */
const useHcmsUnloadListener: () => void
}
declare module "mf_1488_core/EventBus" {
type EventFunctionPayload<C extends CallbackFunction> = C extends (payload: infer P) => void ? P : never;
type WithMask<EventName extends number | string | symbol> = EventName extends string
  ? EventName extends `${infer ModuleName}.${infer EventName}`
    ? `${ModuleName}.${EventName}` | `${ModuleName}.*`
    : EventName & string
  : never;
type IsMask<T extends string> = T extends `${string}*${string}` ? (T extends `*${string}` ? never : true) : false;
type Keys<Events extends EventsObjectType> = keyof Events;
type CheckEventMaskPayload<
  Events extends EventsObjectType,
  Event extends string,
  K extends Keys<Events> = Keys<Events>,
> = K extends Template<Event> ? (MaskMatch<K, Event> extends true ? EventBusListenerPayload<Events, K> : never) : never;
type Template<T, P extends string = '*'> = T extends `${infer A}${P}${infer B}${P}${infer C}`
  ? `${A}${string}${B}${string}${C}`
  : T extends `${infer A}${P}${infer B}`
    ? `${A}${string}${B}`
    : T;
type MaskMatch<T, M> = IsMultiMask<M> extends true ? true : SegmentCount<T> extends SegmentCount<M> ? true : false;
type IsMultiMask<T> = T extends `${string}**` ? true : false;
type SegmentCount<T> = T extends `${string}.${string}.${string}` ? 3 : T extends `${string}.${string}` ? 2 : 1;
class EventBus<Events extends EventsObjectType> {
constructor()
static getCommonInstance(): EventBus<MappedType<EventBusCommonEvents>>
private static getEventName<E extends string | number | symbol>(event: E): string | string[]
/** Event listener func.
   * Нужна, чтобы достать имя события из контекста import('eventemitter2').EventEmitter2, ВАЖНА для подписки событий по маске
   */
private static getListener<C extends CallbackFunction>(cb: C): (this: import('eventemitter2').Listener, payload: EventFunctionPayload<C>) => void
private static commonInstance: EventBus<MappedType<EventBusCommonEvents>>
private readonly $emitter: import('eventemitter2').EventEmitter2
get emitter(): import('eventemitter2').EventEmitter2
off<E extends WithMask<keyof Events>>(event: E, cb: EventBusListener<Events, E>): void
on<E extends WithMask<keyof Events>>(event: E, cb: EventBusListener<Events, E>): () => import('eventemitter2').EventEmitter2
emit<E extends keyof Events>(event: E, payload: EventBusListenerPayload<Events, E>): boolean
}
const eventBus: EventBus<MappedType<EventBusCommonEvents>>
export type CallbackFunction<T = any> = (payload: T, event?: import('eventemitter2').event | import('eventemitter2').eventNS) => void;
export type EventsObjectType = Record<string, CallbackFunction>;
export type EventBusListenerPayload<Events extends EventsObjectType, E extends Keys<Events>> = EventFunctionPayload<
  Events[E]
>;
export type EventBusListener<Events extends EventsObjectType, Event extends string> =
  IsMask<Event> extends true
    ? (payload: CheckEventMaskPayload<Events, Event>, event?: import('eventemitter2').event | import('eventemitter2').eventNS) => void
    : Event extends Keys<Events>
      ? Events[Event]
      : CallbackFunction;
export interface EventBusCommonEvents {
  'async.PORTFOLIO_UPDATE': (payload: boolean) => void;
  'is-user-logged-event': (isUserLogged: boolean) => void;
}
}
declare module "mf_1488_core/SettingsDataService" {
class SettingsDataService<V extends string> {
constructor(private services: SettingsService<V>[], private httpClient: HttpClient)
distributeData(data: Settings<V>): void
/**
   * Метод позволяющий запросить группу(ы) настроек.
   * При передаче пустого массива групп настроек выполняется запрос всех существующих групп, привязанных к роли
   *
   * В неавторизованной зоне возможно выполнение только GET-запроса, в авторизованной - GET и POST.
   * Для запроса большого количества настроек рекомендуется использовать POST-запрос, т.к. при отправке GET-запроса есть вероятность получить
   * ошибку о превышении лимита на размер заголовков/тела запроса.
   *
   */
 requestSettings(groups: string[], method?: MethodValues, params?: RequestParams): Promise<void>
/**
   * @deprecated
   * */
getAllSettingsAndHealthchecksFromServices(): {}
}
class SettingsBase<V extends string> extends ObservableMap<string, Record<string, V>> {
constructor(private _storageKey: string)
get storageKey(): string
mergeCachedSettings(settings: Settings<V>): void
getSettingFromLocalStorage(groupName: string, settingName: string): V
setSettingToLocalStorage(groupName: string, settingName: string, value: V): void
removeSettingFromLocalStorage(groupName: string, settingName: string): void
getAllCachedSettings(): [string, Record<string, V>][]
get(groupName: string): { [x: string]: V; } & { [key: string]: V; }
}
class ObservableMap<K = any, V = any> extends Map<K, V> {
constructor(entries?: [K, V][] | null)
private subject: IObservable<[ObservableMapEvent<K, V>]>
private readonly updateEventInstance: UpdateEventInstance<any, any>
createEvent(type: ObservableMapEvent['type'], key?: K, value?: V): DefaultEvent<K, V>
set(key: K, value: V): this
delete(key: K): false | boolean
clear(): undefined
toJSON(): [K, V][]
toString(): string
fromString(data: string): void | undefined
private merge(newMap: Map<K, V>): void
subscribe(fn: EventFunction<K, V>, deps?: K[]): () => void
unsubscribe(fn: (event: ObservableMapEvent<K, V>) => void): void
track(fn: EventFunction<K, V>): { get: (name: K) => V | undefined; unsubscribe: () => void; reset: () => void; }
}
interface IObservable<T extends [...any]> {
  subscribe(fn: Observer<T>): () => void;
  unsubscribe(fn: Observer<T>): void;
  unsubscribeAll(): void;
  emit(...args: T): void;
}
type Observer<T extends [...any]> = {
  (...args: T): void;
  comparator?: (...args: T) => boolean;
};
class UpdateEventInstance<K extends string = any, V = any> {
constructor(private subject: IObservable<any[]>)
private valuesStack: Partial<Record<K, V>>
readonly debounce: (this: UpdateEventInstance<any, any>) => void
private createCallback(): (this: UpdateEventInstance) => void
private createEvent(): UpdateEvent
private addValue(key: K, value: V): void
send(key: K, value: V): void
}
type UpdateEvent<V extends Record<string, any> = Record<string, any>> = {
  type: 'update';
  values: V;
};
type ObservableMapEvent<K = any, V = any> = DefaultEvent<K, V> | UpdateEvent;
type DefaultEvent<K = any, V = any> = SetEvent<K, V> | DeleteEvent<K, V> | ClearEvent<K>;
type SetEvent<K, V> = {
  key: K;
  type: 'set';
  oldValue: V | undefined;
  value: V;
};
type DeleteEvent<K, V> = {
  key: K;
  type: 'delete';
  oldValue: V | undefined;
};
type ClearEvent<K> = {
  keys: Set<K>;
  type: 'clear';
};
type EventFunction<K, V> = {
  (event: ObservableMapEvent<K, V>): void;
  comparator?: (event: ObservableMapEvent<K, V>) => boolean;
};
type Settings<V extends string> = {
  [key: string]: {
    [key: string]: V;
  };
};
class HttpClient implements HttpInstance {
constructor(config?: HttpRequestConfig)
protected readonly instance: Axios
public defaults: HttpDefaults
/**
   * Метод для регистрации интерцептора на стадии Request
   * @param {any} onFulfilled - функция обработки успешного результата
   * @param {any} onRejected - функция обработки ошибки
   * @returns {InterceptorIdRequest} - числовой id интерсептора
   */
public registerRequestInterceptor({
    onFulfilled,
    onRejected,
  }: InterceptorOptions<HttpInternalRequestConfig>): InterceptorIdRequest
/**
   * Метод для регистрации интерцептора на стадии Response
   * @param {any} onFulfilled - функция обработки успешного результата
   * @param {any} onRejected -  функция обработки ошибки
   * @returns {InterceptorIdResponse} - числовой id интерсептора
   */
public registerResponseInterceptor({
    onFulfilled,
    onRejected,
  }: InterceptorOptions<HttpResponse>): InterceptorIdResponse
/**
   * Метод для удаления Request интерцептора из цепочки обработчиков по id
   * @param {InterceptorIdRequest} interceptorId
   */
public unregisterRequestInterceptor(interceptorId: InterceptorIdRequest): void
/**
   * Метод для удаления Response интерцептора из цепочки обработчиков по id
   * @param {InterceptorIdRequest} interceptorId
   */
public unregisterResponseInterceptor(interceptorId: InterceptorIdResponse): void
/**
   * Метод для удаления всех интерцепторов
   */
public unregisterAllInterceptors(): void
/**
   * Метод позволяет создать валидный uri исходя из переданных в config параметров (url, params и тд)
   * @param {HttpRequestConfig} config
   * @returns {string}
   */
getUri(config?: HttpRequestConfig): string
request<T = any, R = HttpResponse<T>, D = any>(config: HttpRequestConfig<D>): Promise<R>
options<T = any, R = HttpResponse<T>, D = any>(url: string, config?: HttpRequestConfig<D>): Promise<R>
get<T = any, R = HttpResponse<T>, D = any>(url: string, config?: HttpRequestConfig<D>): Promise<R>
head<T = any, R = HttpResponse<T>, D = any>(url: string, config?: HttpRequestConfig<D>): Promise<R>
patch<T = any, R = HttpResponse<T>, D = any>(url: string, data?: D, config?: HttpRequestConfig<D>): Promise<R>
post<T = any, R = HttpResponse<T>, D = any>(url: string, data?: D, config?: HttpRequestConfig<D>): Promise<R>
put<T = any, R = HttpResponse<T>, D = any>(url: string, data?: D, config?: HttpRequestConfig<D>): Promise<R>
delete<T = any, R = HttpResponse<T>, D = any>(url: string, config?: HttpRequestConfig<D>): Promise<R>
patchForm<T = any, R = HttpResponse<T>, D = any>(url: string, data: D | undefined, config: HttpRequestConfig<D> | undefined): Promise<R>
postForm<T = any, R = HttpResponse<T>, D = any>(url: string, data: D | undefined, config: HttpRequestConfig<D> | undefined): Promise<R>
putForm<T = any, R = HttpResponse<T>, D = any>(url: string, data: D | undefined, config: HttpRequestConfig<D> | undefined): Promise<R>
}
interface HttpInstance extends Omit<Axios, 'interceptors'> {
  registerRequestInterceptor: UseInterceptor<HttpInternalRequestConfig>;
  registerResponseInterceptor: UseInterceptor<HttpResponse>;
}
interface UseInterceptor<V> {
  (options: InterceptorOptions<V>): number;
}
type InterceptorOptions<V> = { onFulfilled?: FulfilledCallback<V>; onRejected?: RejectedCallback };
interface FulfilledCallback<T> {
  (value: T): T | Promise<T>;
}
interface RejectedCallback<E = any, R = any> {
  (error: E): R;
}
type HttpInternalRequestConfig<D = any> = import('axios').InternalAxiosRequestConfig<D>;
type HttpResponse<T = any, D = any> = import('axios').AxiosResponse<T, D>;
type HttpDefaults = import('axios').AxiosDefaults;
type HttpRequestConfig<D = any> = import('axios').AxiosRequestConfig<D>;
type InterceptorIdRequest = InterceptorId<'request'>;
type InterceptorId<T extends keyof Interceptors> = ReturnType<Interceptors[T]['use']>;
type Interceptors = Axios['interceptors'];
type InterceptorIdResponse = InterceptorId<'response'>;
type MethodValues = Method[keyof Method];
type Method = typeof METHOD;
type RequestParams = {
  clientId?: string;
  roles?: string[];
  shouldSetTimeout?: boolean;
  segment?: number;
};
type VersionsValues = Versions[keyof Versions];
type Versions = typeof VERSIONS;
const VERSIONS: { readonly BETA1: "1.0.0.0"; readonly BETA2: "2.0.0.0"; readonly PROD: "3.0.0.0"; }
const settingsDataService: SettingsDataService<string>
const useRequestSettings: <Error = any>(groups: string[], method?: MethodValues, params?: RequestParams) => State<Error>
const METHOD: { readonly GET: "GET"; readonly POST: "POST"; }
const DEFAULT_PUBLIC_URL: "/msa/api-gw/core/core-settings-backend/params"
const EPA_PUBLIC_URL: "/anon/cross/rrbs/crsetAnon/v1/params"
const DEFAULT_PRIVATE_URL: "/msa/api-gw/private/core/core-settings-backend/params-headers"
export interface SettingsService<V extends string> extends SettingsBase<V> {
  serviceName: string;
  filter(groupName: string): boolean;
  mergeCachedSettings(settings: Settings<V>): void;
}
const getPrivateUrl: () => "/msa/api-gw/private/core/core-settings-backend/params-headers" | "/openapi/cross/rrbs/crset/v1/params-headers"
const getAdminSettingsUrl: () => "/msa/api-gw/core/core-settings-backend/params"
const getDefaultVersion: () => VersionsValues
const getPublicUrl: () => "/msa/api-gw/core/core-settings-backend/params" | "/anon/cross/rrbs/crsetAnon/v1/params"
}
declare module "mf_1488_core/HealthchecksService" {
class HealthchecksService<V extends HealthcheckSetting = HealthcheckSetting> extends SettingsBase<V> {
constructor(storageKey: string)
serviceName: string
static instance: HealthchecksService<HealthcheckSetting>
static getInstance(storageKey: string): HealthchecksService<HealthcheckSetting>
filter(groupName: string): boolean
}
class SettingsBase<V extends string> extends ObservableMap<string, Record<string, V>> {
constructor(private _storageKey: string)
get storageKey(): string
mergeCachedSettings(settings: Settings<V>): void
getSettingFromLocalStorage(groupName: string, settingName: string): V
setSettingToLocalStorage(groupName: string, settingName: string, value: V): void
removeSettingFromLocalStorage(groupName: string, settingName: string): void
getAllCachedSettings(): [string, Record<string, V>][]
get(groupName: string): { [x: string]: V; } & { [key: string]: V; }
}
class ObservableMap<K = any, V = any> extends Map<K, V> {
constructor(entries?: [K, V][] | null)
private subject: IObservable<[ObservableMapEvent<K, V>]>
private readonly updateEventInstance: UpdateEventInstance<any, any>
createEvent(type: ObservableMapEvent['type'], key?: K, value?: V): DefaultEvent<K, V>
set(key: K, value: V): this
delete(key: K): false | boolean
clear(): undefined
toJSON(): [K, V][]
toString(): string
fromString(data: string): void | undefined
private merge(newMap: Map<K, V>): void
subscribe(fn: EventFunction<K, V>, deps?: K[]): () => void
unsubscribe(fn: (event: ObservableMapEvent<K, V>) => void): void
track(fn: EventFunction<K, V>): { get: (name: K) => V | undefined; unsubscribe: () => void; reset: () => void; }
}
interface IObservable<T extends [...any]> {
  subscribe(fn: Observer<T>): () => void;
  unsubscribe(fn: Observer<T>): void;
  unsubscribeAll(): void;
  emit(...args: T): void;
}
type Observer<T extends [...any]> = {
  (...args: T): void;
  comparator?: (...args: T) => boolean;
};
class UpdateEventInstance<K extends string = any, V = any> {
constructor(private subject: IObservable<any[]>)
private valuesStack: Partial<Record<K, V>>
readonly debounce: (this: UpdateEventInstance<any, any>) => void
private createCallback(): (this: UpdateEventInstance) => void
private createEvent(): UpdateEvent
private addValue(key: K, value: V): void
send(key: K, value: V): void
}
type UpdateEvent<V extends Record<string, any> = Record<string, any>> = {
  type: 'update';
  values: V;
};
type ObservableMapEvent<K = any, V = any> = DefaultEvent<K, V> | UpdateEvent;
type DefaultEvent<K = any, V = any> = SetEvent<K, V> | DeleteEvent<K, V> | ClearEvent<K>;
type SetEvent<K, V> = {
  key: K;
  type: 'set';
  oldValue: V | undefined;
  value: V;
};
type DeleteEvent<K, V> = {
  key: K;
  type: 'delete';
  oldValue: V | undefined;
};
type ClearEvent<K> = {
  keys: Set<K>;
  type: 'clear';
};
type EventFunction<K, V> = {
  (event: ObservableMapEvent<K, V>): void;
  comparator?: (event: ObservableMapEvent<K, V>) => boolean;
};
type Settings<V extends string> = {
  [key: string]: {
    [key: string]: V;
  };
};
type Tuple<T, L extends number> = L extends 6
  ? [T, T, T, T, T, T]
  : L extends 5
    ? [T, T, T, T, T]
    : L extends 4
      ? [T, T, T, T]
      : L extends 3
        ? [T, T, T]
        : L extends 2
          ? [T, T]
          : L extends 1
            ? [T]
            : L extends 0
              ? []
              : never;
const healthchecksService: HealthchecksService<HealthcheckSetting>
const useHealthchecks: <K extends string[]>(...keys: K) => K["length"] extends 1 ? Record<string, HealthcheckSetting> : K["length"] extends 6 ? [Record<string, HealthcheckSetting>, Record<string, HealthcheckSetting>, Record<string, HealthcheckSetting>, Record<string, HealthcheckSetting>, Record<string, HealthcheckSetting>, Record<string, HealthcheckSetting>] : K["length"] extends 5 ? [Record<string, HealthcheckSetting>, Record<string, HealthcheckSetting>, Record<string, HealthcheckSetting>, Record<string, HealthcheckSetting>, Record<string, HealthcheckSetting>] : K["length"] extends 4 ? [Record<string, HealthcheckSetting>, Record<string, HealthcheckSetting>, Record<string, HealthcheckSetting>, Record<string, HealthcheckSetting>] : K["length"] extends 3 ? [Record<string, HealthcheckSetting>, Record<string, HealthcheckSetting>, Record<string, HealthcheckSetting>] : K["length"] extends 2 ? [Record<string, HealthcheckSetting>, Record<string, HealthcheckSetting>] : K["length"] extends 1 ? [Record<string, HealthcheckSetting>] : K["length"] extends 0 ? [] : never
const ACCESS_MODES: { readonly msa: "msa"; readonly legacy: "legacy"; readonly hidden: "hidden"; readonly disabled: "disabled"; }
export type HealthcheckSetting = (typeof ACCESS_MODES)[keyof typeof ACCESS_MODES];
}
declare module "mf_1488_core/AdminFeatureToggleService" {
class FeatureToggleService<T extends string = string> extends WebStorageCacheSingle<boolean> {
constructor(private featureList: Feature<T>[], storage: Storage)
private localMap: Map<string, Feature<T>>
get(featureName: T): boolean
get list(): Feature<T>[]
get defaultMap(): Map<string, Feature<T>>
toggle(featureName: T): void
}
class WebStorageCacheSingle<V = unknown> extends ObservableMap<string, V> implements Cache {
constructor(private name: string, private storage: WebStorage)
private subscriberOnStorage: (event: StorageEvent) => void
private recoverStorage(): void
private onChange: (event: ObservableMapEvent) => void
}
class ObservableMap<K = any, V = any> extends Map<K, V> {
constructor(entries?: [K, V][] | null)
private subject: IObservable<[ObservableMapEvent<K, V>]>
private readonly updateEventInstance: UpdateEventInstance<any, any>
createEvent(type: ObservableMapEvent['type'], key?: K, value?: V): DefaultEvent<K, V>
set(key: K, value: V): this
delete(key: K): false | boolean
clear(): undefined
toJSON(): [K, V][]
toString(): string
fromString(data: string): void | undefined
private merge(newMap: Map<K, V>): void
subscribe(fn: EventFunction<K, V>, deps?: K[]): () => void
unsubscribe(fn: (event: ObservableMapEvent<K, V>) => void): void
track(fn: EventFunction<K, V>): { get: (name: K) => V | undefined; unsubscribe: () => void; reset: () => void; }
}
interface IObservable<T extends [...any]> {
  subscribe(fn: Observer<T>): () => void;
  unsubscribe(fn: Observer<T>): void;
  unsubscribeAll(): void;
  emit(...args: T): void;
}
type Observer<T extends [...any]> = {
  (...args: T): void;
  comparator?: (...args: T) => boolean;
};
class UpdateEventInstance<K extends string = any, V = any> {
constructor(private subject: IObservable<any[]>)
private valuesStack: Partial<Record<K, V>>
readonly debounce: (this: UpdateEventInstance<any, any>) => void
private createCallback(): (this: UpdateEventInstance) => void
private createEvent(): UpdateEvent
private addValue(key: K, value: V): void
send(key: K, value: V): void
}
type UpdateEvent<V extends Record<string, any> = Record<string, any>> = {
  type: 'update';
  values: V;
};
type ObservableMapEvent<K = any, V = any> = DefaultEvent<K, V> | UpdateEvent;
type DefaultEvent<K = any, V = any> = SetEvent<K, V> | DeleteEvent<K, V> | ClearEvent<K>;
type SetEvent<K, V> = {
  key: K;
  type: 'set';
  oldValue: V | undefined;
  value: V;
};
type DeleteEvent<K, V> = {
  key: K;
  type: 'delete';
  oldValue: V | undefined;
};
type ClearEvent<K> = {
  keys: Set<K>;
  type: 'clear';
};
type EventFunction<K, V> = {
  (event: ObservableMapEvent<K, V>): void;
  comparator?: (event: ObservableMapEvent<K, V>) => boolean;
};
interface Cache<K extends string | number = string, V = unknown> {
  get(key: K): V | undefined;
  set(key: K, value: V, ...args: [...any]): this;
  has(key: K): boolean;
  delete(key: K): void;
  forEach(cb: (value: V, key: K) => void): void;
  clear(): void;
  readonly size: number;
}
type WebStorage = KnownKeys<Storage>;
type KnownKeys<T> = {
  [K in keyof T as string extends K ? never : number extends K ? never : K]: T[K];
};
type Feature<T = string> = {
  name: T;
  active: boolean;
  description?: string;
};
type Tuple<T, L extends number> = L extends 6
  ? [T, T, T, T, T, T]
  : L extends 5
    ? [T, T, T, T, T]
    : L extends 4
      ? [T, T, T, T]
      : L extends 3
        ? [T, T, T]
        : L extends 2
          ? [T, T]
          : L extends 1
            ? [T]
            : L extends 0
              ? []
              : never;
/**
 Пример

 {
      name: 'WEBCORE2_2419_test_toggle',
      active: true,
      description: '[temp]: Тестовый тоггл, удалить после внедрения сервиса'
    }

 1. В поле name указывать максимально короткие строковые названия (константы заводить не надо) в формате номерТаски(пространствоВДжире_номер)_краткое_необязательное_описание(если для таски заведено несколько тогглов).
 В качестве разделителя использовать нижнее подчеркивание _.
 Краткое_необязательное_описание должно быть не более 30 символов.
 2. В поле `description` указывать тип тоггла и понятное человеку описание смысла тоггла.

 Возможные типы:

 1. temp - временный тоггл, нужный для выведения задачи, нужно удалить через <=3 месяца
 2. const - постоянный тоггл, который должен оставаться все время, например для включения/выключения сезонных баннеров
 */
const featureToggle: FeatureToggleService<"WEBCORE2_3359" | "WEBCORE2_726" | "WEBCORE2_579" | "WEBCORE2_2878" | "WEBCORE2_1_fp" | "WEBCORE2_3709" | "WEBCORE2_3261">
/**
 * Use case example
 * const test = useFeatureToggle('test');
 * const [feature1, feature2] = useFeatureToggle('feature-1', 'feature-2');
 */
const useFeatureToggle: <K extends ("WEBCORE2_3359" | "WEBCORE2_726" | "WEBCORE2_579" | "WEBCORE2_2878" | "WEBCORE2_1_fp" | "WEBCORE2_3709" | "WEBCORE2_3261")[]>(...keys: K) => K["length"] extends 1 ? boolean : Tuple<boolean, K["length"]>
}
declare module "mf_1488_core/notifications" {
class ToastManagerImpl<P> implements ToastManager<P> {
constructor(private service: ToastService<P>)
clear(): void
delete(id: ToastId): boolean
create(data: P): ToastId
update(id: ToastId, data: Partial<P>): void
isActive(id: ToastId): boolean
}
class ToastService<P> extends Observable<Map<ToastId, P>> {
constructor()
/**
   * Статический счетчик идентификаторов для создания уникальных идентификаторов каждого тоста
   */
private _counter: number
generateId(): ToastId
activeToasts: Map<number, P>
}
const Observable: ObservableConstructor
type ObservableConstructor = {
  new <T1>(): IObservable<[T1]>;
  new <T1, T2>(): IObservable<[T1, T2]>;
  new <T1, T2, T3>(): IObservable<[T1, T2, T3]>;
  readonly prototype: IObservable<any>;
};
interface IObservable<T extends [...any]> {
  subscribe(fn: Observer<T>): () => void;
  unsubscribe(fn: Observer<T>): void;
  unsubscribeAll(): void;
  emit(...args: T): void;
}
type Observer<T extends [...any]> = {
  (...args: T): void;
  comparator?: (...args: T) => boolean;
};
export interface ToastManager<P> {
  create(data: P): ToastId;

  update(id: ToastId, data: Partial<P>): void;

  delete(id: ToastId): boolean;

  clear(): void;

  isActive(id: ToastId): boolean;
}
const toastManager: ToastManagerImpl<ToastData>
export type ToastId = number;
export type ToastData = {
  /** Основной текст */
  title?: import('react').ReactNode;
  /**
   * Тип отображения тоста
   * @default brand
   * */
  type?: 'brand' | 'success' | 'info' | 'warning' | 'critical' | 'draft';
  /** Доп описание под текстом */
  description?: import('react').ReactNode;
  button?: {
    /** Текст кнопки */
    text: string;
  };
  /** Иконка слева */
  icon?: import('react').ReactNode;
  /** Показать кнопку для возможности закрытия тоста пользователем */
  withCloseButton?: boolean;
  /** Функция, отрабатывает при нажатии на кнопку */
  onClickButton?: () => void;
  /** Функция, отрабатывает при закрытии тоста */
  onClose?: () => void;
  /**
   * Автозакрытие тоста по таймауту
   * */
  closeTimeout?: number;
};
}
declare module "mf_1488_core/history" {
class Router<S, H extends RouterHistory<S>> implements RouterHistory<S> {
constructor(private subject$: IObservable<[void]>, private history: H)
private activeKeyForPop: string | null | undefined
location: Location<S>
stack: Stack<S>
get prevLocation(): null | Location<S>
get nextLocation(): null | Location<S>
get length(): number
get action(): Action
go: (delta: number) => void
goForward: () => void
goBack: () => void
createHref: (location: LocationDescriptorObject<S>) => string
block: (prompt?: string | boolean | ListenerFunction<string | false | void, S> | undefined) => UnregisterCallback
listen: (listener: ListenerFunction<void, S>) => UnregisterCallback
push: (path: LocationDescriptor<S> | URL, state?: unknown) => void
replace: (path: LocationDescriptor<S> | URL, state?: unknown) => void
}
interface RouterHistory<S = LocationState> {
  length: number;
  action: Action;
  replace(path: string | LocationDescriptor<S> | URL, state?: unknown): void;
  push(path: string | LocationDescriptor<S> | URL, state?: unknown): void;
  go(delta: number): void;
  goBack(): void;
  goForward(): void;
  listen(listener: ListenerFunction<void, S>): UnregisterCallback;
  block(prompt?: boolean | string | ListenerFunction<string | false | void, S>): UnregisterCallback;
  createHref(location: LocationDescriptorObject<S>): string;
  location: Location<S>;
}
type LocationState = { [k: string]: any };
type Action = 'PUSH' | 'POP' | 'REPLACE';
type LocationDescriptor<S = LocationState> = string | LocationDescriptorObject<S>;
interface LocationDescriptorObject<S = LocationState> {
  pathname?: string;
  search?: string;
  state?: S;
  hash?: string;
  key?: string;
}
type ListenerFunction<R = void, S = LocationState> = (location: Location<S>, action: Action) => R;
interface Location<S = LocationState> {
  pathname: string;
  search: string;
  hash: string;
  key?: string;
  state: S;
}
type UnregisterCallback = () => void;
type Stack<S> = Array<Location<S>>;
interface IObservable<T extends [...any]> {
  subscribe(fn: Observer<T>): () => void;
  unsubscribe(fn: Observer<T>): void;
  unsubscribeAll(): void;
  emit(...args: T): void;
}
type Observer<T extends [...any]> = {
  (...args: T): void;
  comparator?: (...args: T) => boolean;
};
type State = { [k: string]: any };
const history: Router<State, RouterHistory<State>>
const useRouter: () => Router<{ [k: string]: any; }, RouterHistory<{ [k: string]: any; }>>
}
declare module "mf_1488_core/analytics" {
type DtrumInstantAction = {
  // Имя события, аналогичное наименование атрибуту data-action-name
  actionName: string;
  // Опциональный параметр для логирования ошибки
  error?: string | Error;
  actionProperties?: Dtrum.PropertyObject;
};
class AnalyticsService {
constructor(analytics: Analytics[])
private analytics: Analytics[]
/** Публичный метод для получения экземпляра определенной метрики */
public getTarget<T extends TargetServices>(service: T): SelectedService<T> | null
/** Публичный метод для отправки события во все инициализированные экземпляры метрик, по согласованному контракту */
public send(action: AnalyticsAction): void
}
interface Analytics {
  /**
   * Метод для отправки события в аналитику
   */
  send(action: AnalyticsAction): void;
}
/** Генерация динамически возвращаемого типа для метода `getTarget` */
type SelectedService<S extends TargetServices> = S extends TargetServices ? YMService<S> : never;
type YMService<S extends TargetServices> = S extends TargetServices.YM ? typeof yandexMetrics : never;
class YandexMetrics implements Analytics {
constructor(counterId: number)
public readonly counterId: number
public hit<CTX = unknown>(url: string, options?: ym.HitOptions<CTX>): void
public userParams({ stream, product, parameter }: AnalyticsAction): void
public reachGoal({ target: targetName, stream, product, ...restData }: AnalyticsAction): void
public send(action: AnalyticsAction): void
}
/** Функция, для мгновенного логирования записи какого либо события в dynatrace без отслеживания сетевых запросов */
const dtrumInstantAction: (action: DtrumInstantAction) => void
/** Функция, сообщающая окончание текущей сессии пользователя  */
const dtrumEndSession: () => void
/** Хук запускающий слушатель событий dynatrace в приложении */
const useDtrumAppListener: () => void
const dtrumAddActionProperties: ({ parentActionId, javaLong, date, shortString, javaDouble, }: Dtrum.PropertyObject & {    parentActionId: number;}) => void
const dtrumEnterAction: (actionName: string) => number | undefined
const dtrumLeaveAction: (actionId: number) => void
const dtrumReportError: (error: string | Error, actionId?: number) => void
const dtrumActionName: (actionName: string, actionId?: number) => Dtrum.ActionNameResult | undefined
/** Список ключей подключаемых метрик */
export enum TargetServices {
  YM = 'YM',
}
export type AnalyticsAction = {
  /** Обязательные поля для отправки события */
  target: string;
  stream: string;
  product: string;
  /** Нужно только для метода userParams модуля ym */
  parameter?: {
    name: string;
    value: string;
  };
  /** Любые необходимые данные для захвата события */
} & Record<string, unknown>;
const analytics: AnalyticsService
const yandexMetrics: YandexMetrics
}
declare module "mf_1488_core/webView" {
class WebViewAdapter {
constructor(private _platforms?: any)
private subscriptionsMap: Map<string, Set<Subscription<any>>>
private currentPlatform: any
private pageStateHandlerWasSent: boolean
/**
   * Функция слушатель события MessageEvent<{ type: string; data: T, platform: 'ios_h' }>.
   * Событие обязательно должно иметь type - по нему производится подписка, и поле data, которое может быть
   * типизировано пользователем через Generic
   * @param {WebViewEvent} event - прослушиваемое событие
   * @private
   */
private listener(event: WebViewEvent): void
/**
   * Вспомогательный метод, который при регистрации подписки на событие создает функцию возвращающую ошибку по таймауту.
   * В случае подписки с callback возвращается ошибка new Error, в случае подписки без callback - Promise.reject.
   * После возникновения ошибки по таймауту подписка удаляется из subscriptionsMap.
   * @param {string} type - тип события
   * @param {Subscription} subscription - объект подписки
   * @return {number} - timeoutId функции setTimeout
   * @private
   */
private registerEventTimeout(type: string, subscription: Subscription): number | undefined
/**
   * Метод для отправки сообщения от ИБ к WebView.
   * Перед отправкой переданные данные(data) будут преобразованы в JSON с помощью JSON.stringify.
   * @param {string} key - название хэндлера
   * @param data - данные для отправки.
   */
send(key: string, data?: any): void
/**
   * Метод подписки на события от WebView.
   * Событие должно иметь вид {type: string; data: T}. Параметр data можно типизировать через Generic.
   *
   * Подписка осуществляется по type. Можно передать строку для подписки на одно событие
   * или массив строк для подписки на несколько событий.
   * @param props
   * @property {object} props
   * @property {string | string[]} props.types - типы события или тип события
   * @property {WebViewPlatform | WebViewPlatform[] | undefined} props.platforms - параметр позволяющий задать платформу или набор платформ для которых будет осуществлена подписка. Если = undefined, то все платформы считаются разрешенными.
   * @property {boolean | undefined} props.isOnce - частота прослушивания события. Если передан callback, то можно указать прослушивается событие единожды при isOnce=true(default) или будет прослушиваться постоянно при isOnce=false. Если callback не передан, то будет возвращаться Promise, и isOnce будет автоматически = true.
   * @property {number | undefined} props.timeout - таймаут в мс, по истечению которого, если не будет получено событие, вернется ошибка. В случае подписки с callback возвращается ошибка new Error, в случае подписки без callback - Promise.reject.
   * @property {(data: T) => void} props.callback - callback функция, которая будет вызвана при получении события типа type.
   * @return {[(() => void), Promise<T>]} - возвращается кортеж из функции unsubscribe и Promise<T> (если не был передан callback) или undefined (если был передан callback). Promise разрешится при получении события или будет отклонен по истечении timeout (если передан)
   */
subscribe<T>(props: SubscribeWithoutCallback): [() => void, Promise<T> | undefined]
/**
   * Метод подписки на события от WebView.
   * Событие должно иметь вид {type: string; data: T}. Параметр data можно типизировать через Generic.
   *
   * Подписка осуществляется по type. Можно передать строку для подписки на одно событие
   * или массив строк для подписки на несколько событий.
   *
   * @param props
   * @property {object} props
   * @property {string | string[]} props.types - типы события или тип события
   * @property {WebViewPlatform | WebViewPlatform[] | undefined} props.platforms - параметр позволяющий задать платформу или набор платформ для которых будет осуществлена подписка. Если = undefined, то все платформы считаются разрешенными.
   * @property {boolean | undefined} props.isOnce - частота прослушивания события. Если передан callback, то можно указать прослушивается событие единожды при isOnce=true(default) или будет прослушиваться постоянно при isOnce=false. Если callback не передан, то будет возвращаться Promise, и isOnce будет автоматически = true.
   * @property {number | undefined} props.timeout - таймаут в мс, по истечению которого, если не будет получено событие, вернется ошибка. В случае подписки с callback возвращается ошибка new Error, в случае подписки без callback - Promise.reject.
   * @property {(data: T) => void} props.callback - callback функция, которая будет вызвана при получении события типа type.
   * @return {[(() => void), undefined]} - возвращается кортеж из функции unsubscribe и Promise<T> (если не был передан callback) или undefined (если был передан callback). Promise разрешится при получении события или будет отклонен по истечении timeout (если передан)
   */
subscribe<T>(props: SubscribeWithCallback<T>): [() => void, undefined]
/**
   * Метод подписки на события от WebView.
   * Событие должно иметь вид {type: string; data: T}. Параметр data можно типизировать через Generic.
   *
   * Подписка осуществляется по type. Можно передать строку для подписки на одно событие
   * или массив строк для подписки на несколько событий.
   *
   * В случае передачи callback, возвращается кортеж из функции отписки от прослушивания событий unsubscribe и undefined.
   *
   * Если callback не передан, то метод возвращает кортеж из функции unsubscribe и Promise<T>. Promise разрешится при
   * получении события или будет отклонен по истечении timeout (если передан). В случае работы с промисами, isOnce всегда считается равным true.
   * @param props
   * @property {object} props
   * @property {string | string[]} props.types - типы события или тип события
   * @property {WebViewPlatform | WebViewPlatform[] | undefined} props.platforms - параметр позволяющий задать платформу или набор платформ для которых будет осуществлена подписка. Если = undefined, то все платформы считаются разрешенными.
   * @property {boolean | undefined} props.isOnce - частота прослушивания события. Если передан callback, то можно указать прослушивается событие единожды при isOnce=true(default) или будет прослушиваться постоянно при isOnce=false. Если callback не передан, то будет возвращаться Promise, и isOnce будет автоматически = true.
   * @property {number | undefined} props.timeout - таймаут в мс, по истечению которого, если не будет получено событие, вернется ошибка. В случае подписки с callback возвращается ошибка new Error, в случае подписки без callback - Promise.reject.
   * @property {(data: T) => void} props.callback - callback функция, которая будет вызвана при получении события типа type.
   * @return {[(() => void), any]} - возвращается кортеж из функции unsubscribe и Promise<T> (если не был передан callback) или undefined (если был передан callback). Promise разрешится при получении события или будет отклонен по истечении timeout (если передан)
   */
subscribe<T>(props: any): [() => void, any]
/**
   * Метод отписки от прослушивания событий.
   * @param {string[]} types - типы событий
   * @param {string} id - уникальный идентификатор подписки
   */
private unsubscribe({ types, id }: { types: string[]; id: string }): void
/**
   * Поддерживаемые платформы
   * @returns {{readonly HYBRID_IOS: "HYBRID_IOS", readonly HYBRID_ANDROID: "HYBRID_ANDROID", readonly LUNA_ANDROID: "LUNA_ANDROID", readonly LUNA_IOS: "LUNA_IOS", readonly AURORA: "AURORA"}}
   */
get platforms(): { readonly LUNA_IOS: "LUNA_IOS"; readonly LUNA_ANDROID: "LUNA_ANDROID"; readonly HYBRID_ANDROID: "HYBRID_ANDROID"; readonly HYBRID_IOS: "HYBRID_IOS"; readonly AURORA: "AURORA"; }
/**
   * Метод позволяет получить текущую платформу
   * @returns {"LUNA_IOS" | "HYBRID_IOS" | "HYBRID_ANDROID" | "LUNA_ANDROID" | "AURORA"}
   */
getCurrentPlatform(): any
pageStateHandler(source: 'LIGHT' | 'MAIN' | 'CHILD'): void
}
type WebViewPlatform = ValueOf<typeof WEB_VIEW_PLATFORMS>;
const WEB_VIEW_PLATFORMS: { readonly LUNA_IOS: "LUNA_IOS"; readonly LUNA_ANDROID: "LUNA_ANDROID"; readonly HYBRID_ANDROID: "HYBRID_ANDROID"; readonly HYBRID_IOS: "HYBRID_IOS"; readonly AURORA: "AURORA"; }
type WebViewEvent<T = any> = MessageEvent<{ type: string; data: T }>;
type Subscription<T = any> = {
  id: string;
  promise?: {
    resolve: PromiseResolve;
    reject: PromiseReject;
  };
  isOnce: boolean;
  timeout?: number;
  timeoutId?: number;
  callback?: (data: T) => void;
};
type PromiseResolve = <T>(value: T | PromiseLike<T>) => void;
type PromiseReject = (reason?: any) => void;
type SubscribeWithoutCallback = {
  types: string | string[];
  platforms?: WebViewPlatform | WebViewPlatform[];
  isOnce?: boolean;
  timeout?: number;
};
type SubscribeWithCallback<T> = SubscribeWithoutCallback & {
  callback: (data: T) => void;
};
const isHybridIos: boolean
const isHybridAndroid: boolean
const isAurora: boolean
const isSapphireAndroid: boolean
const isSapphireIos: boolean
const webViewAdapter: WebViewAdapter
}
declare module "mf_1488_core/HttpClient" {
interface UseInterceptor<V> {
  (options: InterceptorOptions<V>): number;
}
type InterceptorOptions<V> = { onFulfilled?: FulfilledCallback<V>; onRejected?: RejectedCallback };
interface FulfilledCallback<T> {
  (value: T): T | Promise<T>;
}
interface RejectedCallback<E = any, R = any> {
  (error: E): R;
}
type HttpDefaults = import('axios').AxiosDefaults;
type InterceptorId<T extends keyof Interceptors> = ReturnType<Interceptors[T]['use']>;
type Interceptors = Axios['interceptors'];
class HttpClient implements HttpInstance {
constructor(config?: HttpRequestConfig)
protected readonly instance: Axios
public defaults: HttpDefaults
/**
   * Метод для регистрации интерцептора на стадии Request
   * @param {any} onFulfilled - функция обработки успешного результата
   * @param {any} onRejected - функция обработки ошибки
   * @returns {InterceptorIdRequest} - числовой id интерсептора
   */
public registerRequestInterceptor({
    onFulfilled,
    onRejected,
  }: InterceptorOptions<HttpInternalRequestConfig>): InterceptorIdRequest
/**
   * Метод для регистрации интерцептора на стадии Response
   * @param {any} onFulfilled - функция обработки успешного результата
   * @param {any} onRejected -  функция обработки ошибки
   * @returns {InterceptorIdResponse} - числовой id интерсептора
   */
public registerResponseInterceptor({
    onFulfilled,
    onRejected,
  }: InterceptorOptions<HttpResponse>): InterceptorIdResponse
/**
   * Метод для удаления Request интерцептора из цепочки обработчиков по id
   * @param {InterceptorIdRequest} interceptorId
   */
public unregisterRequestInterceptor(interceptorId: InterceptorIdRequest): void
/**
   * Метод для удаления Response интерцептора из цепочки обработчиков по id
   * @param {InterceptorIdRequest} interceptorId
   */
public unregisterResponseInterceptor(interceptorId: InterceptorIdResponse): void
/**
   * Метод для удаления всех интерцепторов
   */
public unregisterAllInterceptors(): void
/**
   * Метод позволяет создать валидный uri исходя из переданных в config параметров (url, params и тд)
   * @param {HttpRequestConfig} config
   * @returns {string}
   */
getUri(config?: HttpRequestConfig): string
request<T = any, R = HttpResponse<T>, D = any>(config: HttpRequestConfig<D>): Promise<R>
options<T = any, R = HttpResponse<T>, D = any>(url: string, config?: HttpRequestConfig<D>): Promise<R>
get<T = any, R = HttpResponse<T>, D = any>(url: string, config?: HttpRequestConfig<D>): Promise<R>
head<T = any, R = HttpResponse<T>, D = any>(url: string, config?: HttpRequestConfig<D>): Promise<R>
patch<T = any, R = HttpResponse<T>, D = any>(url: string, data?: D, config?: HttpRequestConfig<D>): Promise<R>
post<T = any, R = HttpResponse<T>, D = any>(url: string, data?: D, config?: HttpRequestConfig<D>): Promise<R>
put<T = any, R = HttpResponse<T>, D = any>(url: string, data?: D, config?: HttpRequestConfig<D>): Promise<R>
delete<T = any, R = HttpResponse<T>, D = any>(url: string, config?: HttpRequestConfig<D>): Promise<R>
patchForm<T = any, R = HttpResponse<T>, D = any>(url: string, data: D | undefined, config: HttpRequestConfig<D> | undefined): Promise<R>
postForm<T = any, R = HttpResponse<T>, D = any>(url: string, data: D | undefined, config: HttpRequestConfig<D> | undefined): Promise<R>
putForm<T = any, R = HttpResponse<T>, D = any>(url: string, data: D | undefined, config: HttpRequestConfig<D> | undefined): Promise<R>
}
const http: HttpClient
class HttpError<T = any, D = any> extends import('axios').AxiosError<T, D> {
constructor()
}
export type HttpResponse<T = any, D = any> = import('axios').AxiosResponse<T, D>;
export type HttpRequestConfig<D = any> = import('axios').AxiosRequestConfig<D>;
export type InterceptorIdResponse = InterceptorId<'response'>;
export type InterceptorIdRequest = InterceptorId<'request'>;
export interface HttpInstance extends Omit<Axios, 'interceptors'> {
  registerRequestInterceptor: UseInterceptor<HttpInternalRequestConfig>;
  registerResponseInterceptor: UseInterceptor<HttpResponse>;
}
export type HttpInternalRequestConfig<D = any> = import('axios').InternalAxiosRequestConfig<D>;
}
declare module "mf_1488_core/CoreSettingsService" {
class SettingsBase<V extends string> extends ObservableMap<string, Record<string, V>> {
constructor(private _storageKey: string)
get storageKey(): string
mergeCachedSettings(settings: Settings<V>): void
getSettingFromLocalStorage(groupName: string, settingName: string): V
setSettingToLocalStorage(groupName: string, settingName: string, value: V): void
removeSettingFromLocalStorage(groupName: string, settingName: string): void
getAllCachedSettings(): [string, Record<string, V>][]
get(groupName: string): { [x: string]: V; } & { [key: string]: V; }
}
class ObservableMap<K = any, V = any> extends Map<K, V> {
constructor(entries?: [K, V][] | null)
private subject: IObservable<[ObservableMapEvent<K, V>]>
private readonly updateEventInstance: UpdateEventInstance<any, any>
createEvent(type: ObservableMapEvent['type'], key?: K, value?: V): DefaultEvent<K, V>
set(key: K, value: V): this
delete(key: K): false | boolean
clear(): undefined
toJSON(): [K, V][]
toString(): string
fromString(data: string): void | undefined
private merge(newMap: Map<K, V>): void
subscribe(fn: EventFunction<K, V>, deps?: K[]): () => void
unsubscribe(fn: (event: ObservableMapEvent<K, V>) => void): void
track(fn: EventFunction<K, V>): { get: (name: K) => V | undefined; unsubscribe: () => void; reset: () => void; }
}
interface IObservable<T extends [...any]> {
  subscribe(fn: Observer<T>): () => void;
  unsubscribe(fn: Observer<T>): void;
  unsubscribeAll(): void;
  emit(...args: T): void;
}
type Observer<T extends [...any]> = {
  (...args: T): void;
  comparator?: (...args: T) => boolean;
};
class UpdateEventInstance<K extends string = any, V = any> {
constructor(private subject: IObservable<any[]>)
private valuesStack: Partial<Record<K, V>>
readonly debounce: (this: UpdateEventInstance<any, any>) => void
private createCallback(): (this: UpdateEventInstance) => void
private createEvent(): UpdateEvent
private addValue(key: K, value: V): void
send(key: K, value: V): void
}
type UpdateEvent<V extends Record<string, any> = Record<string, any>> = {
  type: 'update';
  values: V;
};
type ObservableMapEvent<K = any, V = any> = DefaultEvent<K, V> | UpdateEvent;
type DefaultEvent<K = any, V = any> = SetEvent<K, V> | DeleteEvent<K, V> | ClearEvent<K>;
type SetEvent<K, V> = {
  key: K;
  type: 'set';
  oldValue: V | undefined;
  value: V;
};
type DeleteEvent<K, V> = {
  key: K;
  type: 'delete';
  oldValue: V | undefined;
};
type ClearEvent<K> = {
  keys: Set<K>;
  type: 'clear';
};
type EventFunction<K, V> = {
  (event: ObservableMapEvent<K, V>): void;
  comparator?: (event: ObservableMapEvent<K, V>) => boolean;
};
type Settings<V extends string> = {
  [key: string]: {
    [key: string]: V;
  };
};
type Tuple<T, L extends number> = L extends 6
  ? [T, T, T, T, T, T]
  : L extends 5
    ? [T, T, T, T, T]
    : L extends 4
      ? [T, T, T, T]
      : L extends 3
        ? [T, T, T]
        : L extends 2
          ? [T, T]
          : L extends 1
            ? [T]
            : L extends 0
              ? []
              : never;
const coreSettingsService: CoreSettingsService<string>
export type CoreSetting = string;
class CoreSettingsService<V extends CoreSetting = CoreSetting> extends SettingsBase<V> {
constructor(storageKey: string)
serviceName: string
static instance: CoreSettingsService<string>
static getInstance(storageKey: string): CoreSettingsService<string>
filter(groupName: string): boolean
}
const useCoreSettings: <K extends string[]>(...keys: K) => K["length"] extends 1 ? Record<string, string> : K["length"] extends 6 ? [Record<string, string>, Record<string, string>, Record<string, string>, Record<string, string>, Record<string, string>, Record<string, string>] : K["length"] extends 5 ? [Record<string, string>, Record<string, string>, Record<string, string>, Record<string, string>, Record<string, string>] : K["length"] extends 4 ? [Record<string, string>, Record<string, string>, Record<string, string>, Record<string, string>] : K["length"] extends 3 ? [Record<string, string>, Record<string, string>, Record<string, string>] : K["length"] extends 2 ? [Record<string, string>, Record<string, string>] : K["length"] extends 1 ? [Record<string, string>] : K["length"] extends 0 ? [] : never
}
declare module "mf_1488_core/Portfolio" {
type MethodOptions = {
  withState?: boolean;
};
type Result<Data extends Record<string, unknown>, K extends Array<keyof Data>> = K['length'] extends 0
  ? Data
  : Pick<Data, K[number]>;
type ProductState =
  | 'PRODUCT_ACTUAL'
  | 'BACK_SYSTEM_NOT_READY'
  | 'BACK_SYSTEM_ERROR'
  | 'BACK_SYSTEM_OFFLINE'
  | 'ALL_SYSTEM_OFFLINE'
  | 'BANK_RELEASE';
type PackageSecondLevelSystem =
  | SubSystems
  | 'USMZ'
  | 'DIGR'
  | 'POCHTA_BANK'
  | 'OPENWAY_VTB'
  | 'PPOP'
  | 'LOYALITY'
  | 'IBS'
  | 'INS_EXTERNAL_CONTRACT'
  | 'SIGMA_GF'
  | 'PPRS'
  | 'PPCF';
type SubSystems =
  | 'BISQUIT'
  | 'CFT'
  | 'IRBIS'
  | 'M_BANK'
  | 'NPF'
  | 'OPENWAY'
  | 'OPENWAY_MBANK'
  | 'OPENWAY_NEW'
  | 'PROFILE'
  | 'SERVICE_BALANCE'
  | 'SOGAZ_LIFE'
  | 'UNDEFINED'
  | 'CFT_LOAN'
  | 'Z_FRONT'
  | 'INSURANCE_STORAGE';
const ProductKeyMapByType: { readonly CARD: "cards"; readonly INSURANCE: "insurances"; readonly INVEST_PRODUCT: "investAgreements"; readonly LOAN: "loans"; readonly LOYALTY_PROGRAM: "loyaltyPrograms"; readonly METAL: "metalAccounts"; readonly PACKAGE: "packages"; readonly SAVING: "deposits"; readonly WALLET: "wallets"; readonly ACCOUNT: "accounts"; readonly ESCROW: "escrowAccounts"; readonly NPF_ACCOUNT: "npfAccounts"; readonly THIRD_CLIENT_CARD: "thirdClientCards"; readonly TECHNICAL_CARD: "technicalCards"; readonly TECHNICAL_ACCOUNT: "technicalAccounts"; readonly INVEST_CONTRACT: "investmentContracts"; readonly PACKAGE_SECOND_LEVEL: "packagesSecondLevel"; readonly IBS_CONTRACT: "ibsContracts"; readonly PIF: "pifs"; }
const ProductKeyMapByType_1: { readonly CARD: "cards"; readonly INSURANCE: "insurances"; readonly INVEST_PRODUCT: "investAgreements"; readonly LOAN: "loans"; readonly LOYALTY_PROGRAM: "loyaltyPrograms"; readonly METAL: "metalAccounts"; readonly PACKAGE: "packages"; readonly SAVING: "deposits"; readonly WALLET: "wallets"; readonly ACCOUNT: "accounts"; readonly ESCROW: "escrowAccounts"; readonly NPF_ACCOUNT: "npfAccounts"; readonly THIRD_CLIENT_CARD: "thirdClientCards"; readonly TECHNICAL_CARD: "technicalCards"; readonly TECHNICAL_ACCOUNT: "technicalAccounts"; readonly INVEST_CONTRACT: "investmentContracts"; readonly PACKAGE_SECOND_LEVEL: "packagesSecondLevel"; readonly IBS_CONTRACT: "ibsContracts"; readonly PIF: "pifs"; }
type CurrenciesResponseDTO = {
  currencies: Currency[];
};
type Currency = CurrencyBase | CurrencyBankRated;
type CurrencyBase = {
  symbol?: string;
  id: string;
  sell: number;
  buy: number;
  displayCode?: string;
  description?: string;
  shortName?: string;
  multiplier?: number;
  preciousMetal?: boolean;
  isCbRate?: boolean;
  cbTrend: 'DROP' | 'INCREASE' | 'NOT_CHANGED' | 'UNKNOWN';
};
type CurrencyBankRated = CurrencyBase & {
  updateTime?: string;
  sellTrend: 'DROP' | 'INCREASE' | 'NOT_CHANGED';
  buyTrend: 'DROP' | 'INCREASE' | 'NOT_CHANGED';
};
class PortfolioActive implements PortfolioAdapter {
constructor(private activeService: PortfolioActiveApiService, private cacheService: PortfolioCacheWithState)
public subscribe: (fn: Observer<[PortfolioCacheWithStateStruct]>, options?: MethodOptions | undefined) => () => void
public allowedRefetchTypes: readonly ["INVEST_CONTRACT"]
public get<K extends PortfolioActiveProductType[]>(productTypes: K, options?: MethodOptions): Promise<Result<PortfolioActiveStruct, (typeof ProductKeyMapByType)[K[number]][]> & PortfolioState>
/**
   * EXPERIMENTAL
   * @param {K} productTypes
   */
public refetch<K extends typeof this.allowedRefetchTypes>(productTypes: K): void
}
interface PortfolioAdapter {
  get(...args: unknown[]): Promise<unknown>;
  subscribe: (fn: Observer<[unknown]>) => () => void;
}
class PortfolioActiveApiService implements PortfolioService<PortfolioActiveStruct> {
constructor(private coreSettings: CoreSettingsService)
private getPortfolioActive(requestProductTypes: PortfolioActiveProductType[]): PortfolioActiveResponseDTO
private filterResponse(types: PortfolioActiveProductType[], data: Omit<PortfolioActiveResponseDTO, 'loadStatus'>): PortfolioActiveStruct
private getPortfolioActiveWithRetry(productTypes: PortfolioActiveProductType[], callback?: cacheCallback, refetchCount?: any): Promise<PortfolioActiveStruct>
public get(productTypes: PortfolioActiveProductType[], callback?: cacheCallback): Promise<PortfolioActiveStruct>
}
interface PortfolioService<Data extends Record<string, unknown>> {
  get(...args: unknown[]): Promise<Data>;
}
class CoreSettingsService<V extends CoreSetting = CoreSetting> extends SettingsBase<V> {
constructor(storageKey: string)
serviceName: string
static instance: CoreSettingsService<string>
static getInstance(storageKey: string): CoreSettingsService<string>
filter(groupName: string): boolean
}
type CoreSetting = string;
class SettingsBase<V extends string> extends ObservableMap<string, Record<string, V>> {
constructor(private _storageKey: string)
get storageKey(): string
mergeCachedSettings(settings: Settings<V>): void
getSettingFromLocalStorage(groupName: string, settingName: string): V
setSettingToLocalStorage(groupName: string, settingName: string, value: V): void
removeSettingFromLocalStorage(groupName: string, settingName: string): void
getAllCachedSettings(): [string, Record<string, V>][]
get(groupName: string): { [x: string]: V; } & { [key: string]: V; }
}
class ObservableMap<K = any, V = any> extends Map<K, V> {
constructor(entries?: [K, V][] | null)
private subject: IObservable<[ObservableMapEvent<K, V>]>
private readonly updateEventInstance: UpdateEventInstance<any, any>
createEvent(type: ObservableMapEvent['type'], key?: K, value?: V): DefaultEvent<K, V>
set(key: K, value: V): this
delete(key: K): false | boolean
clear(): undefined
toJSON(): [K, V][]
toString(): string
fromString(data: string): void | undefined
private merge(newMap: Map<K, V>): void
subscribe(fn: EventFunction<K, V>, deps?: K[]): () => void
unsubscribe(fn: (event: ObservableMapEvent<K, V>) => void): void
track(fn: EventFunction<K, V>): { get: (name: K) => V | undefined; unsubscribe: () => void; reset: () => void; }
}
interface IObservable<T extends [...any]> {
  subscribe(fn: Observer<T>): () => void;
  unsubscribe(fn: Observer<T>): void;
  unsubscribeAll(): void;
  emit(...args: T): void;
}
type Observer<T extends [...any]> = {
  (...args: T): void;
  comparator?: (...args: T) => boolean;
};
class UpdateEventInstance<K extends string = any, V = any> {
constructor(private subject: IObservable<any[]>)
private valuesStack: Partial<Record<K, V>>
readonly debounce: (this: UpdateEventInstance<any, any>) => void
private createCallback(): (this: UpdateEventInstance) => void
private createEvent(): UpdateEvent
private addValue(key: K, value: V): void
send(key: K, value: V): void
}
type UpdateEvent<V extends Record<string, any> = Record<string, any>> = {
  type: 'update';
  values: V;
};
type ObservableMapEvent<K = any, V = any> = DefaultEvent<K, V> | UpdateEvent;
type DefaultEvent<K = any, V = any> = SetEvent<K, V> | DeleteEvent<K, V> | ClearEvent<K>;
type SetEvent<K, V> = {
  key: K;
  type: 'set';
  oldValue: V | undefined;
  value: V;
};
type DeleteEvent<K, V> = {
  key: K;
  type: 'delete';
  oldValue: V | undefined;
};
type ClearEvent<K> = {
  keys: Set<K>;
  type: 'clear';
};
type EventFunction<K, V> = {
  (event: ObservableMapEvent<K, V>): void;
  comparator?: (event: ObservableMapEvent<K, V>) => boolean;
};
type Settings<V extends string> = {
  [key: string]: {
    [key: string]: V;
  };
};
type PortfolioActiveResponseDTO = PortfolioActiveProductList & PortfolioActiveState;
type PortfolioActiveState = {
  loadStatus: 'LOADED' | 'LOADING';
};
type cacheCallback = (
  data: PortfolioActiveStruct,
  isLoading?: boolean,
  isError?: boolean,
  noEmit?: boolean,
) => void;
class PortfolioCacheWithState extends PortfolioCache<PortfolioCacheWithStateStruct> {
constructor()
subscribeOverride(fn: Observer<[PortfolioCacheWithStateStruct]>, options?: MethodOptions): () => void
toCacheOverride(data: PortfolioActiveStruct, isLoading?: boolean, isError?: boolean, noEmit?: any): void
fromCacheOverride(keys: Array<keyof PortfolioCacheWithStateStruct>, options?: MethodOptions): Pick<PortfolioCacheWithStateStruct, any> | null
}
/**
 * Не использовать как универсальный кэш, решение требует переработки
 * @deprecated
 */
class PortfolioCache<Data extends Record<string, unknown>> {
constructor(private defaultValue?: Data)
private cache: Map<keyof Data, Data[keyof Data]>
private subject$: IObservable<[Data]>
subscribe(fn: Observer<[Data]>): () => void
toCache(data: Data, noEmit?: any): undefined
fromCache<Keys extends Array<keyof Data>>(keys: Keys): Result<Data, Keys> | null
invalidateCache(): void
}
type PortfolioCacheWithStateStruct = PortfolioActiveStruct & PortfolioState;
type PortfolioState = { _state?: PortfolioStateItems };
type PortfolioStateItems = { [K in keyof PortfolioActiveStruct]: ProductState_1 };
type ProductState_1 = {
  isLoading: boolean;
  isError: boolean;
  isRequested: boolean;
};
class PortfolioCurrencies extends PortfolioCache<CurrenciesStruct> implements PortfolioAdapter {
constructor(private service: PortfolioCurrenciesService)
private currentPromise: Promise<CurrenciesResponseDTO> | null
 get<K extends (keyof CurrenciesStruct)[]>(keys: K): Promise<Result<CurrenciesStruct, K>>
}
class PortfolioCurrenciesService implements PortfolioService<CurrenciesResponseDTO> {
constructor()
protected getPortfolioCurrencies(params?: GetPortfolioCurrencies): CurrenciesResponseDTO
public get(): Promise<CurrenciesResponseDTO>
}
type GetPortfolioCurrencies = {
  queryParams?: GetPortfolioCurrenciesParamsDTO;
};
type GetPortfolioCurrenciesParamsDTO = {
  currency_cb: boolean;
};
class PortfolioArchive implements PortfolioAdapter {
constructor(private service: PortfolioArchiveService, private cacheService: PortfolioCacheWithState, eventBus: EventBus<MappedType<EventBusCommonEvents>>)
public subscribe: (fn: Observer<[PortfolioCacheWithStateStruct]>, options?: MethodOptions | undefined) => () => void
private currentPromise: Promise<PortfolioActiveProductList> | null
public get<K extends PortfolioArchiveProductType[]>(productTypes: K, options?: MethodOptions): Promise<Result<PortfolioArchiveStruct, (typeof ProductKeyMapByType_1)[K[number]][]>>
}
class PortfolioArchiveService implements PortfolioService<PortfolioArchiveProductList> {
constructor()
private getPortfolioArchive(): PortfolioActiveResponseDTO
private getPortfolioArchiveWithRetry(callback?: cacheCallback_1, refetchCount?: any): Promise<PortfolioArchiveProductList>
public get(callback?: cacheCallback_1): Promise<PortfolioArchiveProductList>
}
type cacheCallback_1 = (
  data: PortfolioActiveStruct,
  isLoading?: boolean,
  isError?: boolean,
  noEmit?: boolean,
) => void;
class EventBus<Events extends EventsObjectType> {
constructor()
static getCommonInstance(): EventBus<MappedType<EventBusCommonEvents>>
private static getEventName<E extends string | number | symbol>(event: E): string | string[]
/** Event listener func.
   * Нужна, чтобы достать имя события из контекста import('eventemitter2').EventEmitter2, ВАЖНА для подписки событий по маске
   */
private static getListener<C extends CallbackFunction>(cb: C): (this: import('eventemitter2').Listener, payload: EventFunctionPayload<C>) => void
private static commonInstance: EventBus<MappedType<EventBusCommonEvents>>
private readonly $emitter: import('eventemitter2').EventEmitter2
get emitter(): import('eventemitter2').EventEmitter2
off<E extends WithMask<keyof Events>>(event: E, cb: EventBusListener<Events, E>): void
on<E extends WithMask<keyof Events>>(event: E, cb: EventBusListener<Events, E>): () => import('eventemitter2').EventEmitter2
emit<E extends keyof Events>(event: E, payload: EventBusListenerPayload<Events, E>): boolean
}
type EventsObjectType = Record<string, CallbackFunction>;
type CallbackFunction<T = any> = (payload: T, event?: import('eventemitter2').event | import('eventemitter2').eventNS) => void;
type EventFunctionPayload<C extends CallbackFunction> = C extends (payload: infer P) => void ? P : never;
interface EventBusCommonEvents {
  'async.PORTFOLIO_UPDATE': (payload: boolean) => void;
  'is-user-logged-event': (isUserLogged: boolean) => void;
}
type WithMask<EventName extends number | string | symbol> = EventName extends string
  ? EventName extends `${infer ModuleName}.${infer EventName}`
    ? `${ModuleName}.${EventName}` | `${ModuleName}.*`
    : EventName & string
  : never;
type EventBusListener<Events extends EventsObjectType, Event extends string> =
  IsMask<Event> extends true
    ? (payload: CheckEventMaskPayload<Events, Event>, event?: import('eventemitter2').event | import('eventemitter2').eventNS) => void
    : Event extends Keys<Events>
      ? Events[Event]
      : CallbackFunction;
type IsMask<T extends string> = T extends `${string}*${string}` ? (T extends `*${string}` ? never : true) : false;
type Keys<Events extends EventsObjectType> = keyof Events;
type CheckEventMaskPayload<
  Events extends EventsObjectType,
  Event extends string,
  K extends Keys<Events> = Keys<Events>,
> = K extends Template<Event> ? (MaskMatch<K, Event> extends true ? EventBusListenerPayload<Events, K> : never) : never;
type Template<T, P extends string = '*'> = T extends `${infer A}${P}${infer B}${P}${infer C}`
  ? `${A}${string}${B}${string}${C}`
  : T extends `${infer A}${P}${infer B}`
    ? `${A}${string}${B}`
    : T;
type MaskMatch<T, M> = IsMultiMask<M> extends true ? true : SegmentCount<T> extends SegmentCount<M> ? true : false;
type IsMultiMask<T> = T extends `${string}**` ? true : false;
type SegmentCount<T> = T extends `${string}.${string}.${string}` ? 3 : T extends `${string}.${string}` ? 2 : 1;
type EventBusListenerPayload<Events extends EventsObjectType, E extends Keys<Events>> = EventFunctionPayload<
  Events[E]
>;
const usePortfolioActive: <K extends PortfolioActiveProductType[]>(productTypes: K, options?: MethodOptions) => Pick<PortfolioActiveStruct, { readonly CARD: "cards"; readonly INSURANCE: "insurances"; readonly INVEST_PRODUCT: "investAgreements"; readonly LOAN: "loans"; readonly LOYALTY_PROGRAM: "loyaltyPrograms"; readonly METAL: "metalAccounts"; readonly PACKAGE: "packages"; readonly SAVING: "deposits"; readonly WALLET: "wallets"; readonly ACCOUNT: "accounts"; readonly ESCROW: "escrowAccounts"; readonly NPF_ACCOUNT: "npfAccounts"; readonly THIRD_CLIENT_CARD: "thirdClientCards"; readonly TECHNICAL_CARD: "technicalCards"; readonly TECHNICAL_ACCOUNT: "technicalAccounts"; readonly INVEST_CONTRACT: "investmentContracts"; readonly PACKAGE_SECOND_LEVEL: "packagesSecondLevel"; readonly IBS_CONTRACT: "ibsContracts"; readonly PIF: "pifs"; }[K[number]]>
const usePortfolioArchive: <K extends PortfolioActiveProductType[]>(productTypes: K, options?: MethodOptions) => Pick<PortfolioActiveStruct, { readonly CARD: "cards"; readonly INSURANCE: "insurances"; readonly INVEST_PRODUCT: "investAgreements"; readonly LOAN: "loans"; readonly LOYALTY_PROGRAM: "loyaltyPrograms"; readonly METAL: "metalAccounts"; readonly PACKAGE: "packages"; readonly SAVING: "deposits"; readonly WALLET: "wallets"; readonly ACCOUNT: "accounts"; readonly ESCROW: "escrowAccounts"; readonly NPF_ACCOUNT: "npfAccounts"; readonly THIRD_CLIENT_CARD: "thirdClientCards"; readonly TECHNICAL_CARD: "technicalCards"; readonly TECHNICAL_ACCOUNT: "technicalAccounts"; readonly INVEST_CONTRACT: "investmentContracts"; readonly PACKAGE_SECOND_LEVEL: "packagesSecondLevel"; readonly IBS_CONTRACT: "ibsContracts"; readonly PIF: "pifs"; }[K[number]]>
const usePortfolioCurrencies: <K extends "currencies"[]>(keys: K) => Result<CurrenciesResponseDTO, K>
const portfolioActive: PortfolioActive
const portfolioCurrencies: PortfolioCurrencies
const portfolioArchive: PortfolioArchive
export type CurrenciesStruct = CurrenciesResponseDTO;
export type PortfolioActiveProductType =
  | 'ACCOUNT'
  | 'CARD'
  | 'SAVING'
  | 'LOAN'
  | 'INSURANCE'
  | 'METAL'
  | 'INVEST_PRODUCT'
  | 'WALLET'
  | 'PACKAGE'
  | 'LOYALTY_PROGRAM'
  | 'ESCROW'
  | 'THIRD_CLIENT_CARD'
  | 'NPF_ACCOUNT'
  | 'TECHNICAL_CARD'
  | 'TECHNICAL_ACCOUNT'
  | 'INVEST_CONTRACT'
  | 'IBS_CONTRACT'
  | 'PIF'
  | 'PACKAGE_SECOND_LEVEL';
export type PortfolioActiveProductList = {
  accounts: Record<string, Account>;
  deposits: Record<string, Deposit>;
  cards: Record<string, Card>;
  metalAccounts: Record<string, Account>;
  investAgreements: Record<string, Invest>;
  loans: Record<string, Loan>;
  insurances: Record<string, InvesmentLifeInsurance>;
  packages: Record<string, Package>;
  relations: Relation[];
  productAggregationInfoDTO: ProductAggregationInfoDTO;
  thirdClientCards: Record<string, Card>;
  loyaltyPrograms: Record<string, LoyaltyProgram>;
  wallets: Record<string, any>;
  escrowAccounts: Record<string, Account>;
  npfAccounts: Record<string, any>;
  technicalAccounts: Record<string, any>;
  technicalCards: Record<string, any>;
  investmentContracts: Record<string, any>;
  packagesSecondLevel: Record<string, PackageSecondLevel>;
  ibsContracts: Record<string, any>;
  pifs: Record<string, any>;
};
export type PortfolioActiveStruct = Pick<PortfolioActiveProductList, ValueOf<typeof ProductKeyMapByType>>;
export type PortfolioArchiveProductList = PortfolioActiveProductList;
export type PortfolioArchiveProductType = PortfolioActiveProductType;
export type PortfolioArchiveStruct = PortfolioActiveStruct;
/**
 * Статус договора.
 * CLOSED - Закрыт.
 * OPEN - Открыт.
 */
export declare type ContractStatus = 'CLOSED' | 'OPEN';
/**
 * Статус счета.
 * CLOSED - Закрыт.
 * OPEN - Открыт.
 * LOCKED - Блокирован.
 * INACTIVE - Неактивен.
 * RESERVED - Зарезервирован.
 * CLOSING - Закрывается.
 * ARREST - Арест.
 */
export type AccountStatus = 'CLOSED' | 'OPEN' | 'LOCKED' | 'INACTIVE' | 'RESERVED' | 'CLOSING' | 'ARREST';
export type SavingGoalType = {
  accountPublicId: string;
  endDate: string;
  goalName: string;
  goalAmount: number;
  startDate: string;
  category?: string;
  startSum?: number;
  status?: string;
};
export type CurrencyNameISO =
  | 'RUB'
  | 'RUR'
  | 'USD'
  | 'EUR'
  | 'GBP'
  | 'CHF'
  | 'SEK'
  | 'JPY'
  | 'CNY'
  // металлы
  | 'XAU'
  | 'XAG'
  | 'XPT'
  | 'XPD'
  | 'AMD';
export type LoanType =
  | 'KN'
  | 'MORTGAGE'
  | 'AVTO'
  | 'UNDEFINED'
  | 'REVOLVING_CREDIT_LINE_SUB_ACCOUNT'
  | 'REVOLVING_CREDIT_LINE'
  | 'REVOLVING_CREDIT_LINE_PMT'
  | 'SUB_ACCOUNT'
  | 'INSTALLMENT_LOAN'
  | 'DEMAND_LOAN'
  | 'CREDIT_OVERDRAFT_PROTECTION'
  | 'OVERDRAFT_RC'
  | 'COMERCIAL_LOAN'
  | 'CREDIT_BALANCE'
  | 'CREDIT_CARD'
  | 'CREDIT_CARD_24';
export interface LoyaltyAccount {
  accountNumber?: string;
  currency?: string;
  balance?: number;
  productId?: string;
}
export interface LoyaltyOption {
  name?: string;
  code?: string;
  startDate?: string;
  closeDate?: string;
  createTime?: string;
}
export interface LoyaltyBonusCard {
  maskedNumber?: string;
  expiryDate?: string;
  status?: string;
  isBlocked?: boolean;
  timestamp?: string;
  dpan?: string;
}
export interface LoyaltyCategoryAttributes {
  name?: string;
  rate?: number;
  cap?: number;
  mcc?: number[];
  description?: string;
}
export interface LoyaltyCategoryAdditionalParameters {
  name?: string;
  value?: string;
}
export interface LoyaltyCategory {
  id?: string;
  code?: string;
  startDate?: string;
  endDate?: string;
  createTime?: string;
  operatorId?: string;
  initiatorService?: string;
  system?: string;
  categoryAttributes?: LoyaltyCategoryAttributes;
  additionalParameters?: LoyaltyCategoryAdditionalParameters[];
}
export interface LoyaltyProgram {
  name?: string;
  code?: string;
  status?: string;
  accounts?: LoyaltyAccount[];
  options?: LoyaltyOption[];
  cards?: LoyaltyBonusCard[];
  isActive?: boolean;
  categories?: LoyaltyCategory[];
}
export type RelationType =
  | 'CARD_ACCOUNT'
  | 'CARD_MASTER_ACCOUNT'
  | 'CARD_LOAN'
  | 'LOAN_ACCOUNT'
  | 'DEPOSITE_ACCOUNT'
  | 'CARD_MAINCARD';
export interface Relation {
  type: RelationType;
  parentId: string;
  childId: string;
  role: string;
}
export interface BonusOption {
  optionId: string;
  optionName: string;
  startDate: string;
  stopDate: string;
}
export interface Package {
  active: boolean;
  actualTime: string;
  balance?: number;
  bonusOptions?: BonusOption[];
  closeDate?: string;
  endDate: string;
  startDate: string;
  fio?: string;
  id: string;
  miles?: number;
  bonusAmount?: number;
  name: string;
  title?: 'Package';
  bonusAmountAccount?: string;
  milesAccount?: string;
  balanceAccount?: string;
}
export interface MoneyAmount {
  amount: number;
  currency: CurrencyNameISO;
}
export interface Account {
  active: boolean;
  isArrested: boolean;
  publicId: string;
  balance: MoneyAmount;
  closeDate: string;
  endDate: string;
  // id
  key: string;
  mainPage: boolean;
  name: string;
  // Account Number
  number: string;
  order: number;
  status: AccountStatus;
  type: ProductType;
  openDate: string;
  classType: string;
  statusDisplayName: string;
  alias?: string;
  productState?: string;
  actualTime?: string;
  /**
   * @deprecated system should not be used, use systemCode
   */
  system?: string;
  systemCode: SYSTEM_CODE;
  inMigrationProcess?: boolean;
  overdraft?: number;
  branch?: string;
  subProductType?: string;
  debitOperation?: boolean;
}
export interface Card {
  key: string;
  publicId: string;
  order: number;
  type: ProductType;
  name: string;
  number: string;
  paySystem: PaySystem;
  amount: MoneyAmount;
  bonusProgram: string;
  design: string;
  icon: string;
  threadClient: boolean;
  active: boolean;
  mainPage: boolean;
  status: string;
  classType: string;
  statusDisplayName: string;
  cardHolder: string;
  alias?: string;
  actualTime?: string;
  productState?: string;
  cardHolderClientId?: string;
  thirdClient?: boolean;
  // openDate: string;
  accountKey: string; // Всегда есть у вложенных карт, отсутствует у карт без связей
  emosible: string;
  parentKey?: string;
  minNextPaymentAmount: number;
  nextPaymentDate: string;
  pastDueTotal: number;
  creditLimit: number;
  minNextPaymentAmountWithInstallment?: number;
  totalLiability: number;
  multiCurrencyCard?: MoneyAmount[];
  openDate?: string;
  closeDate?: string;
  isVirtualCard?: boolean;
  /**
   * @deprecated system should not be used, use systemCode
   */
  system?: string;
  systemCode: SYSTEM_CODE;
  cardReissuedStatus?: number;
  isPersonPersonalized?: boolean;
  category?: string;
  accountHolder?: string;
  accountHolderClientId?: string;
  isThirdClientCard?: boolean;
  logisticStatusCode?: string;
  ownFunds?: {
    amount: number;
    currency: string;
  };
}
export interface Deposit {
  active: boolean;
  balance: MoneyAmount;
  openDate: string;
  closeDate: string;
  endDate: string;
  key: string;
  publicId: string;
  mainPage: boolean;
  name: string;
  number: string;
  order: number;
  status: ContractStatus;
  type: ProductType;
  rate: number;
  classType: string;
  statusDisplayName: string;
  alias?: string;
  savingGoal?: SavingGoalType;
  monthProfit?: number;
  ver?: number;
  productState?: string;
  actualTime?: string;
  /**
   * @deprecated system should not be used, use systemCode
   */
  system?: string;
  systemCode: SYSTEM_CODE;
  planningAccruedInterestEndMonth?: number;
  inMigrationProcess?: boolean;
  branch?: string;
  subProductType?: string;
}
export interface Invest {
  active: boolean;
  balance: MoneyAmount;
  key: string;
  publicId: string;
  mainPage: boolean;
  name: string;
  number: string;
  order: number;
  relativeRevaluation: number;
  revaluation: number;
  status: AccountStatus;
  type: ProductType;
  productState?: string;
  actualTime?: string;
  /**
   * @deprecated system should not be used, use systemCode
   */
  system?: string;
  systemCode: SYSTEM_CODE;
  openDate: undefined;
  alias?: string;
  isQi?: boolean;
  subContractKind?: number;
  contractType: 'IndividualContract' | 'BrokerContract';
}
export interface InvesmentLifeInsurance {
  status: string;
  publicId: string;
  contractNumber: string;
  actualTime: string;
  productState: string;
  key: string;
  order: number;
  mainPage: boolean;
  classType: string;
  name: string;
  statusDisplayName: string;
  /**
   * @deprecated system should not be used, use systemCode
   */
  system?: string;
  systemCode: SYSTEM_CODE;
  detailAction: string;
  type: ProductType;
  number: string;
  balance: {
    currency: string;
    amount: number;
  };
  active: boolean;
  openDate: string;
  endDate: string;
  isArrested: boolean;
  isFavourite: boolean;
}
export interface Loan {
  account: string;
  active: boolean;
  balance: MoneyAmount;
  closeDate: string;
  endDate: string;
  key: string;
  publicId: string;
  loantype: LoanType;
  mainPage: boolean;
  name: string;
  nextPaymentAmount: number;
  nextPaymentDate: string;
  nextPaymentEndDate: string;
  order: string;
  past: boolean;
  pastSumm: number;
  status: ContractStatus;
  type: ProductType;
  number: string;
  openDate: string;
  organisationUnit: string;
  classType: string;
  statusDisplayName: string;
  alias?: string;
  productState?: string;
  actualTime?: string;
  /**
   * @deprecated system should not be used, use systemCode
   */
  system?: string;
  systemCode: SYSTEM_CODE;
  inMigrationProcess?: boolean;
  branch?: string;
  subProductType?: string;
}
export type Products = Account | Card | Loan | Invest | Deposit;
export type ProductType =
  | 'UNDEFINED'
  | 'MASTER_ACCOUNT'
  | 'MASTER_ACCOUNT_CARD'
  | 'SETTLEMENT_ACCOUNT'
  | 'METALL_ACCOUNT'
  | 'INVESTMENT_ACCOUNT'
  | 'SAVING_ACCOUNT'
  | 'LOAN_ACCOUNT'
  | 'TrivialAccount'
  | 'CARD_ACCOUNT'
  | 'DEBET_CARD'
  | 'DEBET_CARD_ACCOUNT'
  | 'MULTY_CURRENCY_DEBET_CARD'
  | 'MULTY_CURRENCY_DEBET_CARD_ACCOUNT'
  | 'CREDIT_CARD'
  | 'CREDIT_CARD_ACCOUNT'
  | 'DEPOSIT'
  | 'DEPOSIT_ACCOUNT'
  | 'MulticurrencyDeposit'
  | 'MulticurrencyDepositAccount'
  | 'CREDIT'
  | 'CREDIT_ACCOUNT'
  | 'CREDIT_LINE'
  | 'PIGGY_BANK'
  | 'CreditLineAccount'
  | 'MORTGAGE'
  | 'BankProductCollection'
  | 'Autopayment'
  | 'BrokerageInvestmentAccount'
  | 'BrokerageDepoAccount'
  | 'FinancialInstrument'
  | 'UserPersonalInfo'
  | 'CustomerQualificationByPayrollInfo'
  | 'CURRENT_ACCOUNT'
  | 'ESCROW'
  | 'INVESTMENT_LIFE_INSURANCE'
  | 'SAFE_BOX'
  | 'MONEY_BOX_PLUS'
  | 'VTB_ACCOUNT'
  | 'INSURANCE';
export type PaySystem = 'VISA' | 'MC' | 'MIR';
export type AdditionalCurrencies = 'NOK' | 'AZN' | 'TRY' | 'KZT' | 'AMD' | 'GLD' | 'SLR' | 'PLT' | 'PLD';
const SUMMARY_CATEGORY: "SUMMARY"
const CREDIT_CATEGORY: "CREDIT"
const SELF_CATEGORY: "SELF"
export type ProductCategory = typeof SUMMARY_CATEGORY | typeof CREDIT_CATEGORY | typeof SELF_CATEGORY;
export type CurrencyBalanceItemFormated = {
  currency: {
    id: string;
  };
  amount: number;
  sum: number;
  productCategory: ProductCategory;
  converted: boolean;
};
export type ProductBalance = {
  amount: number;
  amountRUB?: number;
  balanceCategory: string;
  currency: CurrencyNameISO;
};
export type ProductAggregationProduct = {
  id: string;
  publicId?: string;
  productBalances: ProductBalance[];
  productName: string;
  productType: ProductType;
};
export type BaseAggregationType = {
  amount: number;
  converted: boolean;
  currency: CurrencyNameISO;
};
export type CurrencyBalanceItem = {
  currency: string;
  amount: number;
  productCategory: ProductCategory;
  converted: boolean;
};
export interface ProductAggregationInfoDTO {
  credit: BaseAggregationType;
  products: ProductAggregationProduct[];
  self: BaseAggregationType;
  summary: BaseAggregationType;
  currencyBalanceList: CurrencyBalanceItem[];
}
export enum SYSTEM_CODE {
  UNDEFINED,
  IRBIS,
  OPENWAY,
  BISQUIT,
  PROFILE,
  M_BANK,
  Z_FRONT,
  CFT,
  OPENWAY_NEW,
  NPF,
  OPENWAY_MBANK,
  SOGAZ_LIFE,
  USMZ,
  CFT_LOAN,
  DIGR,
  INSURANCE_STORAGE,
  POCHTA_BANK,
  OPENWAY_VTB,
  PPOP,
  LOYALTY,
  IBS,
  INS_EXTERNAL_CONTRACT,
  SIGMA_GF,
}
export type PortfolioBalancesProductBalance = {
  data: {
    balance: MoneyAmount;
    mdmId: string;
    number: string;
    publicId: string;
    status: string;
    system: SubSystems;
    timestamp: string;
  };
  errorString: string;
  info: string;
};
export interface PackageSecondLevel {
  id?: string;
  name?: string;
  active?: boolean;
  startDate?: string;
  endDate?: string;
  closeDate?: string;
  actualTime?: string;
  productState?: ProductState;
  system?: PackageSecondLevelSystem;
  systemCode?: SYSTEM_CODE;
}
}
declare module "mf_1488_core/UserService" {
type AccessLevelType = (typeof accessLevels)[number];
const accessLevels: readonly ["FULL_ACCESS", "NO_ACCESS", "NO_ACCESS_IN_CHANNEL", "READ_ONLY"]
type UserSegmentType = 'SELF_EMPLOYED' | '203' | '202' | '207' | '208';
type UserCategory = (typeof USER_CATEGORY)[keyof typeof USER_CATEGORY];
const USER_CATEGORY: { readonly CHILD: "CHILD"; }
type UserInfoResponseChannel = 'WEB' | 'MOB' | 'MESSENGER_TELEGRAM' | 'MESSENGER_VK';
type Role = (typeof ROLE)[keyof typeof ROLE];
type AccessMode = (typeof ACCESS_MODE)[keyof typeof ACCESS_MODE];
class UserSegmentService {
constructor(private hcmsService: HcmsService, private analytics: AnalyticsService)
private subject$: IObservable<[UserSegmentServiceEventsType]>
private userPackageCachedPromise: Promise<IUserPackageData | null> | null
private packageId: string
private packageVisualization: { enabled: boolean; segmentId: string; minTitle: string; midTitle: string; maxTitle: string; theme: { LIGHT: { background: { primary: string; secondary?: string | undefined; gradient?: string | undefined; blurBackgroundImage?: string | undefined; }; animation?: { image: string; animationDuration?: AnimationDuration | undefined; } | undefined; }; DARK: { background: { primary: string; secondary?: string | undefined; gradient?: string | undefined; blurBackgroundImage?: string | undefined; }; animation?: { image: string; animationDuration?: AnimationDuration | undefined; } | undefined; }; }; }
private fetchHcmsSegmentationContent(): Promise<UserSegmentHcmsContentResponseType> | undefined
private fetchUserPackages(): Promise<IUserPackageData | null>
/**
   * Метод получения активного пакета пользователя
   * @returns {Promise<IUserPackageData | null>}
   */
public getUserPackages(): Promise<IUserPackageData | null>
public get id(): string
public get visualization(): { enabled: boolean; segmentId: string; minTitle: string; midTitle: string; maxTitle: string; theme: { LIGHT: { background: { primary: string; secondary?: string | undefined; gradient?: string | undefined; blurBackgroundImage?: string | undefined; }; animation?: { image: string; animationDuration?: AnimationDuration | undefined; } | undefined; }; DARK: { background: { primary: string; secondary?: string | undefined; gradient?: string | undefined; blurBackgroundImage?: string | undefined; }; animation?: { image: string; animationDuration?: AnimationDuration | undefined; } | undefined; }; }; }
public subscribe(callback: Observer<[UserSegmentServiceEventsType]>): () => void
public clearState(): void
}
interface IObservable<T extends [...any]> {
  subscribe(fn: Observer<T>): () => void;
  unsubscribe(fn: Observer<T>): void;
  unsubscribeAll(): void;
  emit(...args: T): void;
}
type Observer<T extends [...any]> = {
  (...args: T): void;
  comparator?: (...args: T) => boolean;
};
type IUserPackageData = {
  packageList: Package[];
};
interface Package {
  active: boolean;
  actualTime: string;
  balance?: number;
  bonusOptions?: BonusOption[];
  closeDate?: string;
  endDate: string;
  startDate: string;
  fio?: string;
  id: string;
  miles?: number;
  bonusAmount?: number;
  name: string;
  title?: 'Package';
  bonusAmountAccount?: string;
  milesAccount?: string;
  balanceAccount?: string;
}
interface BonusOption {
  optionId: string;
  optionName: string;
  startDate: string;
  stopDate: string;
}
class HcmsService implements IHcmsService {
constructor({ httpInstance, persistStorageKey, queryClientConfig }: ConstructorProps)
private readonly http: HttpClient
private readonly queryClient: import('react-query').QueryClient
private readonly persistStorageKey: string | undefined
private readonly relativePathRegex: RegExp
private readonly idKey: string
public readonly hcmsUrl: string
private createHCMSUrl(project: string, model: string, itemId?: string): string
private replaceHCMSHostTemplate(link: string): string
private changeRelativePaths<Data>(data: Data): Data
private fetchHCMSContent<Content>(project: string, model: string, itemId?: string): Promise<Content>
private getKey(project: string, model: string, itemId?: string): string[] | undefined
dehydrateQueryClient(): void
 getContent<Content = any, Error = any>({
    project,
    model,
    itemId,
    cacheOptions,
  }: GetContentProps<Content, Error>): Promise<Content>
resetContent({ project, model, itemId, filters, options }: ResetContentProps): Promise<void>
removeContent({ project, model, itemId, filters }: ResetContentProps): void
}
interface IHcmsService {
  getContent: <Content, Error>(props: GetContentProps<Content, Error>) => Promise<Content>;
  dehydrateQueryClient: () => void;
  resetContent(props: ResetContentProps): Promise<void>;
  removeContent(props: RemoveContentProps): void;
}
type GetContentProps<Content, Error> = KeyProps & {
  cacheOptions?: import('react-query').FetchQueryOptions<Content, Error, Content>;
};
type KeyProps = {
  project: string;
  model: string;
  itemId?: string;
};
type ResetContentProps = KeyProps & {
  filters?: import('react-query/types/core/utils').QueryFilters;
  options?: import('react-query/types/core/types').ResetOptions;
};
type RemoveContentProps = KeyProps & {
  filters?: import('react-query/types/core/utils').QueryFilters;
};
class HttpClient implements HttpInstance {
constructor(config?: HttpRequestConfig)
protected readonly instance: Axios
public defaults: HttpDefaults
/**
   * Метод для регистрации интерцептора на стадии Request
   * @param {any} onFulfilled - функция обработки успешного результата
   * @param {any} onRejected - функция обработки ошибки
   * @returns {InterceptorIdRequest} - числовой id интерсептора
   */
public registerRequestInterceptor({
    onFulfilled,
    onRejected,
  }: InterceptorOptions<HttpInternalRequestConfig>): InterceptorIdRequest
/**
   * Метод для регистрации интерцептора на стадии Response
   * @param {any} onFulfilled - функция обработки успешного результата
   * @param {any} onRejected -  функция обработки ошибки
   * @returns {InterceptorIdResponse} - числовой id интерсептора
   */
public registerResponseInterceptor({
    onFulfilled,
    onRejected,
  }: InterceptorOptions<HttpResponse>): InterceptorIdResponse
/**
   * Метод для удаления Request интерцептора из цепочки обработчиков по id
   * @param {InterceptorIdRequest} interceptorId
   */
public unregisterRequestInterceptor(interceptorId: InterceptorIdRequest): void
/**
   * Метод для удаления Response интерцептора из цепочки обработчиков по id
   * @param {InterceptorIdRequest} interceptorId
   */
public unregisterResponseInterceptor(interceptorId: InterceptorIdResponse): void
/**
   * Метод для удаления всех интерцепторов
   */
public unregisterAllInterceptors(): void
/**
   * Метод позволяет создать валидный uri исходя из переданных в config параметров (url, params и тд)
   * @param {HttpRequestConfig} config
   * @returns {string}
   */
getUri(config?: HttpRequestConfig): string
request<T = any, R = HttpResponse<T>, D = any>(config: HttpRequestConfig<D>): Promise<R>
options<T = any, R = HttpResponse<T>, D = any>(url: string, config?: HttpRequestConfig<D>): Promise<R>
get<T = any, R = HttpResponse<T>, D = any>(url: string, config?: HttpRequestConfig<D>): Promise<R>
head<T = any, R = HttpResponse<T>, D = any>(url: string, config?: HttpRequestConfig<D>): Promise<R>
patch<T = any, R = HttpResponse<T>, D = any>(url: string, data?: D, config?: HttpRequestConfig<D>): Promise<R>
post<T = any, R = HttpResponse<T>, D = any>(url: string, data?: D, config?: HttpRequestConfig<D>): Promise<R>
put<T = any, R = HttpResponse<T>, D = any>(url: string, data?: D, config?: HttpRequestConfig<D>): Promise<R>
delete<T = any, R = HttpResponse<T>, D = any>(url: string, config?: HttpRequestConfig<D>): Promise<R>
patchForm<T = any, R = HttpResponse<T>, D = any>(url: string, data: D | undefined, config: HttpRequestConfig<D> | undefined): Promise<R>
postForm<T = any, R = HttpResponse<T>, D = any>(url: string, data: D | undefined, config: HttpRequestConfig<D> | undefined): Promise<R>
putForm<T = any, R = HttpResponse<T>, D = any>(url: string, data: D | undefined, config: HttpRequestConfig<D> | undefined): Promise<R>
}
interface HttpInstance extends Omit<Axios, 'interceptors'> {
  registerRequestInterceptor: UseInterceptor<HttpInternalRequestConfig>;
  registerResponseInterceptor: UseInterceptor<HttpResponse>;
}
interface UseInterceptor<V> {
  (options: InterceptorOptions<V>): number;
}
type InterceptorOptions<V> = { onFulfilled?: FulfilledCallback<V>; onRejected?: RejectedCallback };
interface FulfilledCallback<T> {
  (value: T): T | Promise<T>;
}
interface RejectedCallback<E = any, R = any> {
  (error: E): R;
}
type HttpInternalRequestConfig<D = any> = import('axios').InternalAxiosRequestConfig<D>;
type HttpResponse<T = any, D = any> = import('axios').AxiosResponse<T, D>;
type HttpDefaults = import('axios').AxiosDefaults;
type HttpRequestConfig<D = any> = import('axios').AxiosRequestConfig<D>;
type InterceptorIdRequest = InterceptorId<'request'>;
type InterceptorId<T extends keyof Interceptors> = ReturnType<Interceptors[T]['use']>;
type Interceptors = Axios['interceptors'];
type InterceptorIdResponse = InterceptorId<'response'>;
type ConstructorProps = {
  httpInstance: HttpClient;
  queryClientConfig?: QueryClientConfig;
  persistStorageKey?: string;
};
type QueryClientConfig = {
  queryCache?: import('react-query/types/core/queryCache').QueryCache;
  mutationCache?: import('react-query/types/core/mutationCache').MutationCache;
  defaultOptions?: import('react-query/types/core/types').DefaultOptions;
};
class AnalyticsService {
constructor(analytics: Analytics[])
private analytics: Analytics[]
/** Публичный метод для получения экземпляра определенной метрики */
public getTarget<T extends TargetServices>(service: T): SelectedService<T> | null
/** Публичный метод для отправки события во все инициализированные экземпляры метрик, по согласованному контракту */
public send(action: AnalyticsAction): void
}
interface Analytics {
  /**
   * Метод для отправки события в аналитику
   */
  send(action: AnalyticsAction): void;
}
type AnalyticsAction = {
  /** Обязательные поля для отправки события */
  target: string;
  stream: string;
  product: string;
  /** Нужно только для метода userParams модуля ym */
  parameter?: {
    name: string;
    value: string;
  };
  /** Любые необходимые данные для захвата события */
} & Record<string, unknown>;
/** Список ключей подключаемых метрик */
enum TargetServices {
  YM = 'YM',
}
/** Генерация динамически возвращаемого типа для метода `getTarget` */
type SelectedService<S extends TargetServices> = S extends TargetServices ? YMService<S> : never;
type YMService<S extends TargetServices> = S extends TargetServices.YM ? typeof yandexMetrics : never;
const yandexMetrics: YandexMetrics
class YandexMetrics implements Analytics {
constructor(counterId: number)
public readonly counterId: number
public hit<CTX = unknown>(url: string, options?: ym.HitOptions<CTX>): void
public userParams({ stream, product, parameter }: AnalyticsAction): void
public reachGoal({ target: targetName, stream, product, ...restData }: AnalyticsAction): void
public send(action: AnalyticsAction): void
}
type UserSegmentsVisualisationThemeType = {
  LIGHT: ColorModeType;
  DARK: ColorModeType;
};
type ColorModeType = {
  background: { primary: string; secondary?: string; gradient?: string; blurBackgroundImage?: string };
  animation?: AnimationType;
};
type AnimationType = {
  image: string;
  animationDuration?: AnimationDuration;
};
interface AnimationDuration {
  common: number;
  rotate: number;
}
type UserSegmentServiceEventsType = { type: 'set'; payload: string };
const userSegmentService: UserSegmentService
class CoreSettingsService<V extends CoreSetting = CoreSetting> extends SettingsBase<V> {
constructor(storageKey: string)
serviceName: string
static instance: CoreSettingsService<string>
static getInstance(storageKey: string): CoreSettingsService<string>
filter(groupName: string): boolean
}
type CoreSetting = string;
class SettingsBase<V extends string> extends ObservableMap<string, Record<string, V>> {
constructor(private _storageKey: string)
get storageKey(): string
mergeCachedSettings(settings: Settings<V>): void
getSettingFromLocalStorage(groupName: string, settingName: string): V
setSettingToLocalStorage(groupName: string, settingName: string, value: V): void
removeSettingFromLocalStorage(groupName: string, settingName: string): void
getAllCachedSettings(): [string, Record<string, V>][]
get(groupName: string): { [x: string]: V; } & { [key: string]: V; }
}
class ObservableMap<K = any, V = any> extends Map<K, V> {
constructor(entries?: [K, V][] | null)
private subject: IObservable<[ObservableMapEvent<K, V>]>
private readonly updateEventInstance: UpdateEventInstance<any, any>
createEvent(type: ObservableMapEvent['type'], key?: K, value?: V): DefaultEvent<K, V>
set(key: K, value: V): this
delete(key: K): false | boolean
clear(): undefined
toJSON(): [K, V][]
toString(): string
fromString(data: string): void | undefined
private merge(newMap: Map<K, V>): void
subscribe(fn: EventFunction<K, V>, deps?: K[]): () => void
unsubscribe(fn: (event: ObservableMapEvent<K, V>) => void): void
track(fn: EventFunction<K, V>): { get: (name: K) => V | undefined; unsubscribe: () => void; reset: () => void; }
}
class UpdateEventInstance<K extends string = any, V = any> {
constructor(private subject: IObservable<any[]>)
private valuesStack: Partial<Record<K, V>>
readonly debounce: (this: UpdateEventInstance<any, any>) => void
private createCallback(): (this: UpdateEventInstance) => void
private createEvent(): UpdateEvent
private addValue(key: K, value: V): void
send(key: K, value: V): void
}
type UpdateEvent<V extends Record<string, any> = Record<string, any>> = {
  type: 'update';
  values: V;
};
type ObservableMapEvent<K = any, V = any> = DefaultEvent<K, V> | UpdateEvent;
type DefaultEvent<K = any, V = any> = SetEvent<K, V> | DeleteEvent<K, V> | ClearEvent<K>;
type SetEvent<K, V> = {
  key: K;
  type: 'set';
  oldValue: V | undefined;
  value: V;
};
type DeleteEvent<K, V> = {
  key: K;
  type: 'delete';
  oldValue: V | undefined;
};
type ClearEvent<K> = {
  keys: Set<K>;
  type: 'clear';
};
type EventFunction<K, V> = {
  (event: ObservableMapEvent<K, V>): void;
  comparator?: (event: ObservableMapEvent<K, V>) => boolean;
};
type Settings<V extends string> = {
  [key: string]: {
    [key: string]: V;
  };
};
class ObservableObject<T extends Base> {
constructor(data?: T)
private subject: IObservable<[Events<T, keyof T, T[keyof T]>]>
values: T
get<K extends keyof T>(key: K): T[K]
set<K extends keyof T>(key: K, value: T[K]): void
update(newValues: Partial<T>): void
delete<K extends keyof T>(key: K): void
clear(): void
get size(): number
subscribe(fn: CallbackFn<T>): () => void
unsubscribe(fn: CallbackFn<T>): void
}
type Base = Record<string, unknown>;
type CallbackFn<T extends Base> = (event: Events<T>) => void;
type Events<T extends Base, K extends keyof T = keyof T, V extends T[K] = T[K]> =
  | Set<T, K, V>
  | Update<T>
  | Delete<T, K>
  | Clear<T>;
type Set<T extends Base, K extends keyof T, V extends T[K]> = {
  type: 'set';
  value: V;

  key: K;
  oldValue: V | undefined;
};
type Update<T extends Base> = {
  type: 'update';
  values: T;
  updatedKeys: Array<keyof T>;
};
type Delete<T extends Base, K extends keyof T> = {
  type: 'delete';
  values: Partial<T>;
  key: K;
};
type Clear<T extends Base> = {
  type: 'clear';
  values: Partial<T>;
};
export type IUserData = Partial<{
  maskedTrustedPhoneNumber: string;
  firstName: string;
  firstNameLatin: string;
  lastName: string;
  lastNameLatin: string;
  middleName: string;
  clientId: string;
  channel: string;
  thisChannelAccess: string;
  lastChannelAccess: string;
  birthday: string;
  branchBik: string;
  branchName: string;
  cardBalanceKindId: string;
  email: string;
  phoneMobile: string;
  phoneWork: string;
  registrationDate: string;
  regionCode: string;
  regionName: string;
  citizenship: string;
  gender: string;
  unc: string;
  userInfoId: number;
  accessLevel: AccessLevelType;
  hasNpfAccounts: boolean;
  isFirstVisit: boolean;
  isNewClient: boolean;
  hasDko: boolean;
  isRegionConfirmed: boolean;
  isVip: boolean;
  clientAlias: string;
  segment: UserSegmentType[];
  /**
   * Флаг обозначающий текущий статус актуальности ДУЛ
   * true - просрочен
   * false - актуален
   *  */
  noValidDUL: boolean;
  noValidDNT: boolean;
  AdditionalCardPerson: string;
  category: UserCategory;
  userInfoResponseChannel: UserInfoResponseChannel;
  readOnlyReasonCode: ReadOnlyReasonCode;
}>;
class UserService {
constructor(service: typeof userSegmentService, private coreSettingsService: CoreSettingsService)
private role: Role | "UNSET"
private accessMode: "UNSET" | AccessMode
private readonly privateUserPackage: UserSegmentService
private isDULValid: boolean
private isDNTValid: boolean
private readOnlyReasonCode: ReadOnlyReasonCode | null
private static instance: UserService
static getInstance(): UserService
get userPackage(): UserSegmentService
/**
   * Метод для установки значения поля isDNTValid
   */
private setIsDNTValid(): void
/**
   * Метод для установки значения поля readOnlyReasonCode
   * @returns {ReadOnlyReasonCode | null}
   * @private
   */
private setReadOnlyReasonCode(): ReadOnlyReasonCode | null
/**
   * Метод для установки значения поля isDULValid (валидность документов удостоверяющих личность)
   */
private setIsDULValid(): undefined
/**
   * Метод возвращает роль пользователя, если значение не установлено, вернется 'UNSET'
   * @returns {Role | "UNSET"}
   */
getRole(): Role | "UNSET"
/**
   * Метод для установки роли пользователя, для сброса значения ставится 'UNSET'
   * Устанавливается при перезагрузке страницы в инициализации публичной зоны, либо при логинизации со страницы авторизации
   * @param {Role | "UNSET"} role
   */
setRole(role: Role | 'UNSET'): void
/**
   * Метод возвращает уровень доступа пользователя, если значение не установлено, вернется 'UNSET'
   * @returns {AccessMode | "UNSET"}
   */
getAccessMode(): "UNSET" | AccessMode
/**
   * Метод для установки уровня доступа пользователя, для сброса значения ставится 'UNSET'
   * @param {AccessMode | "UNSET"} mode
   */
setAccessMode(mode: AccessMode | 'UNSET'): void
/**
   * Метод для получения значения поля isDULValid (валидность документов удостоверяющих личность)
   * @returns {boolean}
   */
getIsDULValid(): boolean
/**
   * Метод для получения значения поля isDNTValid
   * @returns {boolean}
   */
getIsDNTValid(): boolean
/**
   * Метод для получения значения поля readOnlyReasonCode
   * @returns {ReadOnlyReasonCode | null }
   */
getReadOnlyReasonCode(): ReadOnlyReasonCode | null
/**
   * Метод для проверки верхнеуровнего корса на все блокировки
   * @returns {boolean}
   */
isRestrictionsEnable(): boolean
/**
   * Метод для вычисления всех блокировок
   */
checkRestrictions(): undefined
/**
   * Метод для получения приоритетной блокировки
   * @returns {Restriction | null}
   */
getRestriction(): Restriction | ReadOnlyReasonCode | null
/**
   * Данные пользователя, наблюдаемый объект
   * */
data: ObservableObject<Partial<{ maskedTrustedPhoneNumber: string; firstName: string; firstNameLatin: string; lastName: string; lastNameLatin: string; middleName: string; clientId: string; channel: string; thisChannelAccess: string; lastChannelAccess: string; birthday: string; branchBik: string; branchName: string; cardBalanceKindId: string; email: string; phoneMobile: string; phoneWork: string; registrationDate: string; regionCode: string; regionName: string; citizenship: string; gender: string; unc: string; userInfoId: number; accessLevel: "FULL_ACCESS" | "NO_ACCESS" | "NO_ACCESS_IN_CHANNEL" | "READ_ONLY"; hasNpfAccounts: boolean; isFirstVisit: boolean; isNewClient: boolean; hasDko: boolean; isRegionConfirmed: boolean; isVip: boolean; clientAlias: string; segment: UserSegmentType[]; noValidDUL: boolean; noValidDNT: boolean; AdditionalCardPerson: string; category: "CHILD"; userInfoResponseChannel: UserInfoResponseChannel; readOnlyReasonCode: ReadOnlyReasonCode; }>>
/**
   * Метод для обновления данных пользователя (поле data)
   * */
updateData(newData: Partial<IUserData>): void
/**
   * Подписка на изменнения данных пользователя (возвращает функцию для отписки)
   * */
subscribe(onChange: CallbackFn<IUserData>): () => void
/**
   *  Метод для очистки инстанса. Роль и уровень доступа устанавливаются в 'UNSET'. Данные очищаются
   */
clear(): void
}
export type Restriction = (typeof RESTRICTION)[keyof typeof RESTRICTION];
export type ReadOnlyReasonCode = (typeof READ_ONLY_REASON_CODE)[keyof typeof READ_ONLY_REASON_CODE];
/**
 * Хук для подписки на данные userService-а для роли MAIN
 * @returns {never}
 */
function useUserInfo(): Partial<{ maskedTrustedPhoneNumber: string; firstName: string; firstNameLatin: string; lastName: string; lastNameLatin: string; middleName: string; clientId: string; channel: string; thisChannelAccess: string; lastChannelAccess: string; birthday: string; branchBik: string; branchName: string; cardBalanceKindId: string; email: string; phoneMobile: string; phoneWork: string; registrationDate: string; regionCode: string; regionName: string; citizenship: string; gender: string; unc: string; userInfoId: number; accessLevel: "FULL_ACCESS" | "NO_ACCESS" | "NO_ACCESS_IN_CHANNEL" | "READ_ONLY"; hasNpfAccounts: boolean; isFirstVisit: boolean; isNewClient: boolean; hasDko: boolean; isRegionConfirmed: boolean; isVip: boolean; clientAlias: string; segment: UserSegmentType[]; noValidDUL: boolean; noValidDNT: boolean; AdditionalCardPerson: string; category: "CHILD"; userInfoResponseChannel: UserInfoResponseChannel; readOnlyReasonCode: ReadOnlyReasonCode; }>
const ROLE: { readonly MAIN: "MAIN"; readonly LITE: "LITE"; readonly CHILD: "CHILD"; }
const ACCESS_MODE: { readonly FULL_ACCESS: "FULL_ACCESS"; readonly NO_ACCESS: "NO_ACCESS"; readonly NO_ACCESS_IN_CHANNEL: "NO_ACCESS_IN_CHANNEL"; }
const RESTRICTION: { readonly DNT: "DNT"; readonly DUL: "DUL"; }
const READ_ONLY_REASON_CODE: { readonly DBO_LOCKED_SLEEPING: "DBO_LOCKED_SLEEPING"; readonly UPDATING_DNT: "UPDATING_DNT"; readonly UPDATING_IMSI: "UPDATING_IMSI"; readonly FRAUD_read_only_standart: "FRAUD_read_only_standart"; readonly FRAUD_read_only_hard: "FRAUD_read_only_hard"; readonly SECURITY_DECISION_ufm_read: "SECURITY_DECISION_ufm_read"; readonly SECURITY_DECISION_skik_read: "SECURITY_DECISION_skik_read"; }
/**
 * Инстанс UserService для роли пользователя MAIN
 * @type {UserService<IUserData>}
 */
const userService: UserService
}
declare module "mf_1488_core/LayoutService" {
class LayoutService<T = string> {
constructor()
private readonly partsMap: PartsMap<T>
showSplash(): void
hideSplash(): void
isVisible(part: PartName): boolean
show(parts: PartName | PartName[], id: T): void
hide(parts: PartName | PartName[], id: T): void
clear(part: PartName): void
subscribe(part: PartName, fn: Observer<[LayoutVisibilityEvent]>): () => void
unsubscribe(part: PartName, fn: Observer<[LayoutVisibilityEvent]>): void
}
class LayoutItemToggle<T> {
constructor(visible?: any)
private subject$: IObservable<[LayoutVisibilityEvent]>
private visible: boolean
private hiddenStack: Set<T>
private add(item: T): undefined | Set<T>
private delete(item: T): boolean
private emitEvent(): void
isVisible(): boolean
getStack(): Set<T>
hide(id: T): undefined
show(id: T): undefined
clearStack(): void
subscribe(fn: Observer<[LayoutVisibilityEvent]>): () => void
unsubscribe(fn: Observer<[LayoutVisibilityEvent]>): void
}
interface IObservable<T extends [...any]> {
  subscribe(fn: Observer<T>): () => void;
  unsubscribe(fn: Observer<T>): void;
  unsubscribeAll(): void;
  emit(...args: T): void;
}
type Observer<T extends [...any]> = {
  (...args: T): void;
  comparator?: (...args: T) => boolean;
};
type PartsMap<T> = Record<PartName, LayoutItemToggle<T>>;
/**
 * Скрывает части layout
 * @param parts - Элементы, которые нужно спрятать на странице
 * @param id    - Название компонента
 */
const useHideLayoutParts: (parts: PartName | PartName[], id: string) => void
/**
 * Параметр видимости части layout
 * @param part
 */
const useLayoutVisibility: (part: ValueOf<{ readonly FOOTER: "footer"; readonly HEADER: "header"; readonly TABBAR: "tabBar"; readonly NAVBAR: "navBar"; readonly SIDEBAR: "sidebar"; readonly ASIDE_NAV: "aside_nav"; readonly RIGHT_ASIDE: "right_aside"; readonly SEGMENT_BACKGROUND: "segment_background"; }>) => boolean
/**
 * Включает на странице сегментный бекграунд
 * @param id - Название компонента
 * @param media - Условия отображения по устройствам (isDesktop, isMobile, isTablet)
 * Если media не передать, сегментная шапка будет отображаться везде.
 * example: useSegmentBackground('SomeComponent', { isDesktop: true, isMobile: false, isTablet: false })
 */
const useSegmentBackground: (id: string, media?: Partial<{    isDesktop: boolean;    isMobile: boolean;    isTablet: boolean;}>) => void
const LAYOUT_PARTS: { readonly FOOTER: "footer"; readonly HEADER: "header"; readonly TABBAR: "tabBar"; readonly NAVBAR: "navBar"; readonly SIDEBAR: "sidebar"; readonly ASIDE_NAV: "aside_nav"; readonly RIGHT_ASIDE: "right_aside"; readonly SEGMENT_BACKGROUND: "segment_background"; }
const layoutService: LayoutService<string>
export type PartName = ValueOf<typeof LAYOUT_PARTS>;
export type LayoutVisibilityEvent = { type: 'toggle'; isVisible: boolean };
}
declare module "mf_1488_core/ThemeService" {
/** @deprecated используйте ThemeModeContext */
type AppThemeContextValueOld = {
  theme: AppContextTheme;
  setColorsMode: (mode: AppColorsMode) => void;
  setSystemTheme: () => void;
};
type AppContextTheme = {
  colorsMode: AppColorsMode;
};
type ThemeModeContextValue = {
  isSystem: boolean;
  mode: ThemeModes;
  setMode(mode: ThemeModes): void;
  resetModeToSystem(): void;
};
class DefaultTheme extends Theme<[IPalette<typeof omegaColors>, IPalette<typeof uikitColors>]> {
constructor(public colorPalettes: [IPalette<typeof omegaColors>, IPalette<typeof uikitColors>])
}
class Theme<P extends IPalette[] = IPalette[]> implements ITheme<P> {
constructor(public colorPalettes: P)
private $mode: "DARK" | "LIGHT"
private $currentClassName: string | undefined
isSystem: boolean
get mode(): "DARK" | "LIGHT"
private set mode(mode: any): void
setMode(mode: ThemeModes | undefined): void
}
interface IPalette<
  T extends Record<ThemeModes, Record<string, unknown>> = Record<ThemeModes, Record<string, unknown>>,
> {
  colors: T;
  classNames: { [K in ThemeModes]?: string | undefined } | undefined;
  getColorsByMode: GetColorsByMode<T>;

  getClassNameByMode(mode: ThemeModes): string | undefined;

  name: string;
}
type GetColorsByMode<
  T extends { [K in ThemeModes]: Record<string, any> } = { [K in ThemeModes]: Record<string, any> },
> = <M extends ThemeModes>(mode: M) => T[M];
interface ITheme<P extends IPalette[] = IPalette[]> {
  mode: ThemeModes;
  isSystem: boolean;
  colorPalettes: P;
}
const omegaColors: { readonly DARK: any; readonly LIGHT: { primary4: any; primary8: any; primary12: any; primary16: any; primary24: any; primary32: any; primary40: any; primary60: any; primary70: any; primary_primary: any; primary_secondary: any; primary_tertiary: any; primaryInverted4: any; primaryInverted8: any; primaryInverted12: any; primaryInverted16: any; primaryInverted24: any; primaryInverted32: any; primaryInverted40: any; primaryInverted60: any; primaryInverted70: any; primaryInverted_primary: any; primaryInverted_secondary: any; primaryInverted_tertiary: any; constant4: any; constant8: any; constant12: any; constant16: any; constant24: any; constant32: any; constant40: any; constant60: any; constant70: any; constant80: any; constant90: any; constant_primary: any; constantInverted4: any; constantInverted8: any; constantInverted12: any; constantInverted16: any; constantInverted24: any; constantInverted32: any; constantInverted40: any; constantInverted60: any; constantInverted70: any; constantInverted_primary: any; constantInverted_secondary: any; constantInverted_tertiary: any; transparent_primary: any; brand4: any; brand8: any; brand12: any; brand16: any; brand24: any; brand32: any; brand40: any; brand_primary: any; brand_secondary: any; brand_tertiary: any; success4: any; success8: any; success12: any; success16: any; success24: any; success32: any; success40: any; success_primary: any; success_secondary: any; success_tertiary: any; info4: any; info8: any; info12: any; info16: any; info24: any; info32: any; info40: any; info_primary: any; info_secondary: any; info_tertiary: any; warning4: any; warning8: any; warning12: any; warning16: any; warning24: any; warning32: any; warning40: any; warning_primary: any; warning_secondary: any; warning_tertiary: any; critical4: any; critical8: any; critical12: any; critical16: any; critical24: any; critical32: any; critical40: any; critical_primary: any; critical_secondary: any; critical_tertiary: any; neutral4: any; neutral8: any; neutral12: any; neutral16: any; neutral24: any; neutral32: any; neutral40: any; neutral_primary: any; neutral_secondary: any; neutral_tertiary: any; text_primary: any; text_secondary: any; text_brand: any; text_success: any; text_info: any; text_warning: any; text_critical: any; text_neutral: any; text_constantPrimary: any; text_constantSecondary: any; icon_placeholder: any; icon_primary: any; icon_secondary: any; icon_brand: any; icon_success: any; icon_info: any; icon_warning: any; icon_critical: any; icon_neutral: any; icon_constantPrimary: any; icon_constantSecondary: any; elevation0_body: any; elevation0_borderNormal: any; elevation0_borderHover: any; elevation0_borderClick: any; elevation1_bodyNormal: any; elevation1_bodyHover: any; elevation1_bodyClick: any; elevation1_borderNormal: any; elevation1_borderHover: any; elevation1_borderClick: any; background0_primary: any; background0_secondary: any; background0_brand: any; background0_success: any; background0_info: any; background0_warning: any; background0_critical: any; background0_neutral: any; background1_primary: any; background1_secondary: any; background1_brand: any; background1_success: any; background1_info: any; background1_warning: any; background1_critical: any; background1_neutral: any; background2_primary: any; background2_secondary: any; background2_brand: any; background2_success: any; background2_info: any; background2_warning: any; background2_critical: any; background2_neutral: any; overlay_primary: any; informer_title: any; informer_text: any; informer_description: any; informer_closeIcon: any; informer_brand_body: any; informer_brand_border: any; informer_brand_icon: any; informer_success_body: any; informer_success_border: any; informer_success_icon: any; informer_info_body: any; informer_info_border: any; informer_info_icon: any; informer_warning_body: any; informer_warning_border: any; informer_warning_icon: any; informer_critical_body: any; informer_critical_border: any; informer_critical_icon: any; informer_neutral_body: any; informer_neutral_border: any; informer_neutral_icon: any; accordion_title: any; accordion_textValue: any; accordion_textDescription: any; accordion_textLabel: any; accordion_icon: any; link_primary_textNormal: any; link_primary_iconNormal: any; link_primary_textHover: any; link_primary_iconHover: any; link_primary_textClick: any; link_primary_iconClick: any; link_brand_textNormal: any; link_brand_textHover: any; link_brand_textClick: any; link_brand_iconNormal: any; link_brand_iconHover: any; link_brand_iconClick: any; link_success_textNormal: any; link_success_textHover: any; link_success_textClick: any; link_success_iconNormal: any; link_success_iconHover: any; link_success_iconClick: any; link_info_textNormal: any; link_info_textHover: any; link_info_textClick: any; link_info_iconNormal: any; link_info_iconHover: any; link_info_iconClick: any; link_warning_textNormal: any; link_warning_textHover: any; link_warning_textClick: any; link_warning_iconNormal: any; link_warning_iconHover: any; link_warning_iconClick: any; link_critical_textNormal: any; link_critical_textHover: any; link_critical_textClick: any; link_critical_iconNormal: any; link_critical_iconHover: any; link_critical_iconClick: any; link_neutral_textNormal: any; link_neutral_textHover: any; link_neutral_textClick: any; link_neutral_iconNormal: any; link_neutral_iconHover: any; link_neutral_iconClick: any; link_constant_textNormal: any; link_constant_textHover: any; link_constant_textClick: any; link_constant_iconNormal: any; link_constant_iconHover: any; link_constant_iconClick: any; badge_primary_body: any; badge_primary_icon: any; badge_primary_text: any; badge_brand_body: any; badge_brand_icon: any; badge_brand_text: any; badge_success_body: any; badge_success_icon: any; badge_success_text: any; badge_info_body: any; badge_info_icon: any; badge_info_text: any; badge_warning_body: any; badge_warning_icon: any; badge_warning_text: any; badge_critical_body: any; badge_critical_icon: any; badge_critical_text: any; badge_neutral_body: any; badge_neutral_icon: any; badge_neutral_text: any; bubble_text: any; bubble_bodyPrimary: any; bubble_bodyBrand: any; bubble_bodySuccess: any; bubble_bodyInfo: any; bubble_bodyWarning: any; bubble_bodyCritical: any; bubble_bodyNeutral: any; button_filled_primary_bodyNormal: any; button_filled_primary_bodyHover: any; button_filled_primary_bodyClick: any; button_filled_primary_text: any; button_filled_primary_icon: any; button_filled_constant_bodyNormal: any; button_filled_constant_bodyHover: any; button_filled_constant_bodyClick: any; button_filled_constant_text: any; button_filled_constant_icon: any; button_filled_brand_bodyNormal: any; button_filled_brand_bodyHover: any; button_filled_brand_bodyClick: any; button_filled_success_bodyNormal: any; button_filled_success_bodyHover: any; button_filled_success_bodyClick: any; button_filled_info_bodyNormal: any; button_filled_info_bodyHover: any; button_filled_info_bodyClick: any; button_filled_warning_bodyNormal: any; button_filled_warning_bodyHover: any; button_filled_warning_bodyClick: any; button_filled_critical_bodyNormal: any; button_filled_critical_bodyHover: any; button_filled_critical_bodyClick: any; button_filled_neutral_bodyNormal: any; button_filled_neutral_bodyHover: any; button_filled_neutral_bodyClick: any; button_filled_text: any; button_filled_icon: any; button_outlined_body: any; button_outlined_brand_borderNormal: any; button_outlined_brand_borderHover: any; button_outlined_brand_borderClick: any; button_outlined_brand_text: any; button_outlined_brand_icon: any; button_outlined_success_borderNormal: any; button_outlined_success_borderHover: any; button_outlined_success_borderClick: any; button_outlined_success_text: any; button_outlined_success_icon: any; button_outlined_info_borderNormal: any; button_outlined_info_borderHover: any; button_outlined_info_borderClick: any; button_outlined_info_text: any; button_outlined_info_icon: any; button_outlined_warning_borderNormal: any; button_outlined_warning_borderHover: any; button_outlined_warning_borderClick: any; button_outlined_warning_text: any; button_outlined_warning_icon: any; button_outlined_critical_borderNormal: any; button_outlined_critical_borderHover: any; button_outlined_critical_borderClick: any; button_outlined_critical_text: any; button_outlined_critical_icon: any; button_outlined_neutral_borderNormal: any; button_outlined_neutral_borderHover: any; button_outlined_neutral_borderClick: any; button_outlined_neutral_text: any; button_outlined_neutral_icon: any; button_transparent_bodyNormal: any; button_transparent_brand_bodyHover: any; button_transparent_brand_bodyClick: any; button_transparent_brand_text: any; button_transparent_brand_icon: any; button_transparent_success_bodyHover: any; button_transparent_success_bodyClick: any; button_transparent_success_text: any; button_transparent_success_icon: any; button_transparent_info_bodyHover: any; button_transparent_info_bodyClick: any; button_transparent_info_text: any; button_transparent_info_icon: any; button_transparent_warning_bodyHover: any; button_transparent_warning_bodyClick: any; button_transparent_warning_text: any; button_transparent_warning_icon: any; button_transparent_critical_bodyHover: any; button_transparent_critical_bodyClick: any; button_transparent_critical_text: any; button_transparent_critical_icon: any; button_transparent_neutral_bodyHover: any; button_transparent_neutral_bodyClick: any; button_transparent_neutral_text: any; button_transparent_neutral_icon: any; button_transparent_primary_bodyHover: any; button_transparent_primary_bodyClick: any; button_transparent_primary_text: any; button_transparent_primary_icon: any; button_tonned_brand_bodyNormal: any; button_tonned_brand_bodyHover: any; button_tonned_brand_bodyClick: any; button_tonned_brand_text: any; button_tonned_brand_icon: any; button_tonned_success_bodyNormal: any; button_tonned_success_bodyHover: any; button_tonned_success_bodyClick: any; button_tonned_success_text: any; button_tonned_success_icon: any; button_tonned_info_bodyNormal: any; button_tonned_info_bodyHover: any; button_tonned_info_bodyClick: any; button_tonned_info_text: any; button_tonned_info_icon: any; button_tonned_warning_bodyNormal: any; button_tonned_warning_bodyHover: any; button_tonned_warning_bodyClick: any; button_tonned_warning_text: any; button_tonned_warning_icon: any; button_tonned_critical_bodyNormal: any; button_tonned_critical_bodyHover: any; button_tonned_critical_bodyClick: any; button_tonned_critical_text: any; button_tonned_critical_icon: any; button_tonned_neutral_bodyNormal: any; button_tonned_neutral_bodyHover: any; button_tonned_neutral_bodyClick: any; button_tonned_neutral_text: any; button_tonned_neutral_icon: any; button_tonned_primary_bodyNormal: any; button_tonned_primary_bodyHover: any; button_tonned_primary_bodyClick: any; button_tonned_primary_text: any; button_tonned_primary_icon: any; button_text_primary_textNormal: any; button_text_primary_iconNormal: any; button_text_primary_textHover: any; button_text_primary_iconHover: any; button_text_primary_textClick: any; button_text_primary_iconClick: any; button_text_brand_textNormal: any; button_text_brand_textHover: any; button_text_brand_textClick: any; button_text_brand_iconNormal: any; button_text_brand_iconHover: any; button_text_brand_iconClick: any; button_text_success_textNormal: any; button_text_success_textHover: any; button_text_success_textClick: any; button_text_success_iconNormal: any; button_text_success_iconHover: any; button_text_success_iconClick: any; button_text_info_textNormal: any; button_text_info_textHover: any; button_text_info_textClick: any; button_text_info_iconNormal: any; button_text_info_iconHover: any; button_text_info_iconClick: any; button_text_warning_textNormal: any; button_text_warning_textHover: any; button_text_warning_textClick: any; button_text_warning_iconNormal: any; button_text_warning_iconHover: any; button_text_warning_iconClick: any; button_text_critical_textNormal: any; button_text_critical_textHover: any; button_text_critical_textClick: any; button_text_critical_iconNormal: any; button_text_critical_iconHover: any; button_text_critical_iconClick: any; button_text_neutral_textNormal: any; button_text_neutral_textHover: any; button_text_neutral_textClick: any; button_text_neutral_iconNormal: any; button_text_neutral_iconHover: any; button_text_neutral_iconClick: any; button_text_constant_textNormal: any; button_text_constant_textHover: any; button_text_constant_textClick: any; button_text_constant_iconNormal: any; button_text_constant_iconHover: any; button_text_constant_iconClick: any; divider_thin: any; divider_fat: any; input_body: any; input_bodyDisabled: any; input_borderNormal: any; input_borderHover: any; input_borderClick: any; input_borderActive: any; input_borderFilled: any; input_borderWarning: any; input_borderDisabled: any; input_borderReadOnly: any; input_textPlaceholder: any; input_textValue: any; input_textValueDisabled: any; input_textAdditional: any; input_textDescription: any; input_icon: any; input_iconDisabled: any; tab_counterBodyNormal: any; tab_counterText: any; tab_indicator: any; tab_off_text: any; tab_off_icon: any; tab_off_bodyNormal: any; tab_off_bodyHover: any; tab_off_bodyClick: any; tab_on_icon: any; tab_on_text: any; tab_on_bodyNormal: any; tab_on_bodyHover: any; tab_on_bodyClick: any; textField_textPlaceholder: any; textField_textLabel: any; textField_textDescription: any; textField_textOptional: any; textField_textWarning: any; toast_body: any; toast_title: any; toast_text: any; toast_description: any; toast_closeIcon: any; toast_brand_body: any; toast_brand_border: any; toast_brand_icon: any; toast_success_body: any; toast_success_border: any; toast_success_icon: any; toast_info_body: any; toast_info_border: any; toast_info_icon: any; toast_warning_body: any; toast_warning_border: any; toast_warning_icon: any; toast_critical_body: any; toast_critical_border: any; toast_critical_icon: any; toast_neutral_body: any; toast_neutral_border: any; toast_neutral_icon: any; steps_active_bodyNormal: any; steps_active_bodyHover: any; steps_active_bodyClick: any; steps_inactive_bodyNormal: any; steps_inactive_bodyHover: any; steps_inactive_bodyClick: any; suggest_off_text: any; suggest_off_icon: any; suggest_off_bodyNormal: any; suggest_off_bodyHover: any; suggest_off_bodyClick: any; suggest_off_borderNormal: any; suggest_off_borderHover: any; suggest_off_borderClick: any; suggest_on_text: any; suggest_on_icon: any; suggest_on_bodyNormal: any; suggest_on_bodyHover: any; suggest_on_bodyClick: any; suggest_on_borderNormal: any; suggest_on_borderHover: any; suggest_on_borderClick: any; userChoice_toggle: any; userChoice_toggleDisabled: any; userChoice_textValue: any; userChoice_textDescription: any; userChoice_textWarning: any; userChoice_textLabel: any; userChoice_off_body: any; userChoice_off_bodyNormal: any; userChoice_off_bodyHover: any; userChoice_off_bodyClick: any; userChoice_off_bodyDisabled: any; userChoice_off_bodyWarning: any; userChoice_off_borderNormal: any; userChoice_off_borderHover: any; userChoice_off_borderClick: any; userChoice_off_borderDisabled: any; userChoice_on_bodyNormal: any; userChoice_on_bodyHover: any; userChoice_on_bodyClick: any; userChoice_on_bodyDisabled: any; userChoice_on_bodyWarning: any; chips_filled_off_text: any; chips_filled_off_textDisabled: any; chips_filled_off_iconPrimary: any; chips_filled_off_iconSecondary: any; chips_filled_off_bodyNormal: any; chips_filled_off_bodyHover: any; chips_filled_off_bodyClick: any; chips_filled_off_bodyDisabled: any; chips_filled_on_text: any; chips_filled_on_textDisabled: any; chips_filled_on_iconPrimary: any; chips_filled_on_iconSecondary: any; chips_filled_on_bodyNormal: any; chips_filled_on_bodyHover: any; chips_filled_on_bodyClick: any; chips_filled_on_bodyDisabled: any; chips_outlined_off_text: any; chips_outlined_off_textDisabled: any; chips_outlined_off_iconPrimary: any; chips_outlined_off_iconSecondary: any; chips_outlined_off_bodyNormal: any; chips_outlined_off_bodyHover: any; chips_outlined_off_bodyClick: any; chips_outlined_off_bodyDisabled: any; chips_outlined_off_border: any; chips_outlined_on_text: any; chips_outlined_on_textDisabled: any; chips_outlined_on_iconPrimary: any; chips_outlined_on_iconSecondary: any; chips_outlined_on_bodyNormal: any; chips_outlined_on_bodyHover: any; chips_outlined_on_bodyClick: any; chips_outlined_on_bodyDisabled: any; chips_outlined_on_border: any; hint_body: any; hint_ground: any; hint_title: any; hint_description: any; hint_icon: any; tooltip_body: any; tooltip_text: any; venusOrange0: any; venusOrange50: any; venusOrange100: any; venusOrange200: any; venusOrange300: any; venusOrange400: any; venusOrange500: any; venusOrange600: any; venusOrange700: any; venusOrange800: any; venusOrange900: any; venusOrange950: any; venusOrange1000: any; andromedanLime0: any; andromedanLime50: any; andromedanLime100: any; andromedanLime200: any; andromedanLime300: any; andromedanLime400: any; andromedanLime500: any; andromedanLime600: any; andromedanLime700: any; andromedanLime800: any; andromedanLime900: any; andromedanLime950: any; andromedanLime1000: any; earthyTeal0: any; earthyTeal50: any; earthyTeal100: any; earthyTeal200: any; earthyTeal300: any; earthyTeal400: any; earthyTeal500: any; earthyTeal600: any; earthyTeal700: any; earthyTeal800: any; earthyTeal900: any; earthyTeal950: any; earthyTeal1000: any; uranianAqua0: any; uranianAqua50: any; uranianAqua100: any; uranianAqua200: any; uranianAqua300: any; uranianAqua400: any; uranianAqua500: any; uranianAqua600: any; uranianAqua700: any; uranianAqua800: any; uranianAqua900: any; uranianAqua950: any; uranianAqua1000: any; omegaBlue0: any; omegaBlue50: any; omegaBlue100: any; omegaBlue200: any; omegaBlue300: any; omegaBlue400: any; omegaBlue500: any; omegaBlue600: any; omegaBlue700: any; omegaBlue800: any; omegaBlue900: any; omegaBlue950: any; omegaBlue1000: any; galaxyPurple0: any; galaxyPurple50: any; galaxyPurple100: any; galaxyPurple200: any; galaxyPurple300: any; galaxyPurple400: any; galaxyPurple500: any; galaxyPurple600: any; galaxyPurple700: any; galaxyPurple800: any; galaxyPurple900: any; galaxyPurple950: any; galaxyPurple1000: any; martianRed0: any; martianRed50: any; martianRed100: any; martianRed200: any; martianRed300: any; martianRed400: any; martianRed500: any; martianRed600: any; martianRed700: any; martianRed800: any; martianRed900: any; martianRed950: any; martianRed1000: any; moonGray0: any; moonGray50: any; moonGray100: any; moonGray200: any; moonGray300: any; moonGray400: any; moonGray500: any; moonGray600: any; moonGray700: any; moonGray800: any; moonGray900: any; moonGray950: any; moonGray1000: any; titanGray0: any; titanGray50: any; titanGray100: any; titanGray200: any; titanGray300: any; titanGray400: any; titanGray500: any; titanGray600: any; titanGray700: any; titanGray800: any; titanGray900: any; titanGray950: any; titanGray1000: any; rheaGray0: any; rheaGray50: any; rheaGray100: any; rheaGray200: any; rheaGray300: any; rheaGray400: any; rheaGray500: any; rheaGray600: any; rheaGray700: any; rheaGray800: any; rheaGray900: any; rheaGray950: any; rheaGray1000: any; spaceGraphite0: any; spaceGraphite100: any; spaceGraphite200: any; spaceGraphite300: any; spaceGraphite400: any; spaceGraphite500: any; spaceGraphite600: any; spaceGraphite700: any; spaceGraphite800: any; spaceGraphite900: any; black: any; white: any; }; }
const uikitColors: { readonly DARK: { specialStatic: { primeBackground: string; primePressedButton: string; primeHoverButton: string; primePrimaryButton: string; softElectricBlue: string; bannerLightSecondary: string; bannerLightPrimary: string; bannerDarkSecondary: string; bannerDarkPrimary: string; bannerBlack: string; bannerWhite: string; softGray: string; softMallowPurple: string; softPurple: string; softPink: string; softRed: string; softPapaya: string; softYellow: string; softGreen: string; softTiffany: string; softSkyBlue: string; softNiceBlue: string; softBlue: string; gray: string; night: string; rainySky: string; fuchsiaDeep: string; fuchsia: string; violetDeep: string; violet: string; violetLight: string; orangeDeep: string; orange: string; orangeLight: string; yellow: string; tiffanyBlue: string; tiffanyDark: string; tiffanyDeep: string; tiffany: string; greenDeep: string; green: string; greenLight: string; blueDeep: string; blue: string; blueLight: string; }; specialInvert: { softElectricBlue: string; softGray: string; softMallowPurple: string; softPurple: string; softPink: string; softRed: string; softPapaya: string; softYellow: string; softGreen: string; softTiffany: string; softSkyBlue: string; softNiceBlue: string; softBlue: string; blueDark: string; gray: string; rainySky: string; fuchsiaDeep: string; fuchsia: string; violetDeep: string; violet: string; violetLight: string; orangeDeep: string; orange: string; orangeLight: string; yellow: string; tiffanyBlue: string; tiffanyDark: string; tiffanyDeep: string; tiffany: string; greenDeep: string; green: string; greenLight: string; blueDeep: string; blue: string; blueLight: string; }; background: { shadow: string; surfaceSuccess: string; surfaceWarn: string; surfaceDanger: string; inversion: string; cardHover: string; card: string; tertiaryHover: string; tertiary: string; header: string; celesteBlue: string; basic: string; page: string; secondary: string; primary: string; }; basic: { primaryLight: string; primary: string; disable: string; press: string; hover: string; tertiary: string; secondary: string; }; status: { pressDanger: string; hoverDanger: string; danger: string; pressSuccess: string; hoverSuccess: string; success: string; pressWarn: string; hoverWarn: string; warn: string; }; text: { staticBlack: string; staticWhite: string; inversion: string; tertiary: string; secondary: string; primary: string; }; }; readonly LIGHT: { specialStatic: { primeBackground: string; primePressedButton: string; primeHoverButton: string; primePrimaryButton: string; softElectricBlue: string; bannerLightSecondary: string; bannerLightPrimary: string; bannerDarkSecondary: string; bannerDarkPrimary: string; bannerBlack: string; bannerWhite: string; softGray: string; softMallowPurple: string; softPurple: string; softPink: string; softRed: string; softPapaya: string; softYellow: string; softGreen: string; softTiffany: string; softSkyBlue: string; softNiceBlue: string; softBlue: string; gray: string; night: string; rainySky: string; fuchsiaDeep: string; fuchsia: string; violetDeep: string; violet: string; violetLight: string; orangeDeep: string; orange: string; orangeLight: string; tiffanyBlue: string; tiffanyDark: string; tiffany: string; greenDeep: string; green: string; greenLight: string; blueDeep: string; blue: string; blueLight: string; }; specialInvert: { softElectricBlue: string; softGray: string; softMallowPurple: string; softPurple: string; softPink: string; softRed: string; softPapaya: string; softYellow: string; softGreen: string; softTiffany: string; softSkyBlue: string; softNiceBlue: string; softBlue: string; blueDark: string; gray: string; rainySky: string; fuchsiaDeep: string; fuchsia: string; violetDeep: string; violet: string; violetLight: string; orangeDeep: string; orange: string; orangeLight: string; yellow: string; tiffanyBlue: string; tiffanyDark: string; tiffanyDeep: string; tiffany: string; greenDeep: string; green: string; greenLight: string; blueDeep: string; blue: string; blueLight: string; }; background: { shadow: string; header: string; surfaceSuccess: string; surfaceWarn: string; surfaceDanger: string; inversion: string; cardHover: string; card: string; tertiaryHover: string; tertiary: string; celesteBlue: string; basic: string; page: string; secondary: string; primary: string; }; status: { pressDanger: string; hoverDanger: string; danger: string; pressSuccess: string; hoverSuccess: string; success: string; pressWarn: string; hoverWarn: string; warn: string; }; text: { staticBlack: string; staticWhite: string; inversion: string; tertiary: string; secondary: string; primary: string; }; basic: { disable: string; press: string; hover: string; tertiary: string; secondary: string; primaryLight: string; primary: string; }; }; }
interface IObservable<T extends [...any]> {
  subscribe(fn: Observer<T>): () => void;
  unsubscribe(fn: Observer<T>): void;
  unsubscribeAll(): void;
  emit(...args: T): void;
}
type Observer<T extends [...any]> = {
  (...args: T): void;
  comparator?: (...args: T) => boolean;
};
type OmegaColors = typeof omegaColors;
type UikitColors = typeof uikitColors;
type ThemeServiceEvents =
  | {
      type: 'updateColors';
      payload: UikitColors['DARK'] | UikitColors['LIGHT'];
    }
  | {
      type: 'updateMode';
      payload: ThemeModes;
    };
/** @deprecated используйте ThemeModeContext */
const AppThemeContextOld: React.Context<AppThemeContextValueOld>
const ThemeModeContext: React.Context<ThemeModeContextValue>
const UiKitProvider: ({ children }: import('react').PropsWithChildren<unknown>) => React.JSX.Element
const OmegaProvider: ({ children }: import('react').PropsWithChildren<unknown>) => React.JSX.Element
const Provider: ({ children }: import('react').PropsWithChildren<unknown>) => React.JSX.Element
const themeServiceInstance: ThemeService
/** @deprecated используйте объект THEME_MODES, type ThemeModes */
export enum AppColorsMode {
  LIGHT = 'LIGHT',
  DARK = 'DARK',
}
const THEME_MODES: { readonly DARK: "DARK"; readonly LIGHT: "LIGHT"; }
class ThemeService {
constructor()
private static instance: ThemeService | undefined
public static getInstance(): ThemeService
private static isThemeMode(modeFromStorage: string | null): modeFromStorage is ThemeModes
private theme: DefaultTheme
private isInitiated: boolean
private subject: IObservable<[ThemeServiceEvents]>
private addBrowserModeListener(): void
/**
   * Инициализация сервиса
   * */
init(): undefined
/**
   * Получение текущего цветового режима
   * @return ThemeModes
   * */
get currentMode(): ThemeModes
/**
   * Получение текущих цветов в зависимости от текущего режима
   * */
get currentColors(): { omega: any; uikit: { specialStatic: { primeBackground: string; primePressedButton: string; primeHoverButton: string; primePrimaryButton: string; softElectricBlue: string; bannerLightSecondary: string; bannerLightPrimary: string; bannerDarkSecondary: string; bannerDarkPrimary: string; bannerBlack: string; bannerWhite: string; softGray: string; softMallowPurple: string; softPurple: string; softPink: string; softRed: string; softPapaya: string; softYellow: string; softGreen: string; softTiffany: string; softSkyBlue: string; softNiceBlue: string; softBlue: string; gray: string; night: string; rainySky: string; fuchsiaDeep: string; fuchsia: string; violetDeep: string; violet: string; violetLight: string; orangeDeep: string; orange: string; orangeLight: string; yellow: string; tiffanyBlue: string; tiffanyDark: string; tiffanyDeep: string; tiffany: string; greenDeep: string; green: string; greenLight: string; blueDeep: string; blue: string; blueLight: string; }; specialInvert: { softElectricBlue: string; softGray: string; softMallowPurple: string; softPurple: string; softPink: string; softRed: string; softPapaya: string; softYellow: string; softGreen: string; softTiffany: string; softSkyBlue: string; softNiceBlue: string; softBlue: string; blueDark: string; gray: string; rainySky: string; fuchsiaDeep: string; fuchsia: string; violetDeep: string; violet: string; violetLight: string; orangeDeep: string; orange: string; orangeLight: string; yellow: string; tiffanyBlue: string; tiffanyDark: string; tiffanyDeep: string; tiffany: string; greenDeep: string; green: string; greenLight: string; blueDeep: string; blue: string; blueLight: string; }; background: { shadow: string; surfaceSuccess: string; surfaceWarn: string; surfaceDanger: string; inversion: string; cardHover: string; card: string; tertiaryHover: string; tertiary: string; header: string; celesteBlue: string; basic: string; page: string; secondary: string; primary: string; }; basic: { primaryLight: string; primary: string; disable: string; press: string; hover: string; tertiary: string; secondary: string; }; status: { pressDanger: string; hoverDanger: string; danger: string; pressSuccess: string; hoverSuccess: string; success: string; pressWarn: string; hoverWarn: string; warn: string; }; text: { staticBlack: string; staticWhite: string; inversion: string; tertiary: string; secondary: string; primary: string; }; } | { specialStatic: { primeBackground: string; primePressedButton: string; primeHoverButton: string; primePrimaryButton: string; softElectricBlue: string; bannerLightSecondary: string; bannerLightPrimary: string; bannerDarkSecondary: string; bannerDarkPrimary: string; bannerBlack: string; bannerWhite: string; softGray: string; softMallowPurple: string; softPurple: string; softPink: string; softRed: string; softPapaya: string; softYellow: string; softGreen: string; softTiffany: string; softSkyBlue: string; softNiceBlue: string; softBlue: string; gray: string; night: string; rainySky: string; fuchsiaDeep: string; fuchsia: string; violetDeep: string; violet: string; violetLight: string; orangeDeep: string; orange: string; orangeLight: string; tiffanyBlue: string; tiffanyDark: string; tiffany: string; greenDeep: string; green: string; greenLight: string; blueDeep: string; blue: string; blueLight: string; }; specialInvert: { softElectricBlue: string; softGray: string; softMallowPurple: string; softPurple: string; softPink: string; softRed: string; softPapaya: string; softYellow: string; softGreen: string; softTiffany: string; softSkyBlue: string; softNiceBlue: string; softBlue: string; blueDark: string; gray: string; rainySky: string; fuchsiaDeep: string; fuchsia: string; violetDeep: string; violet: string; violetLight: string; orangeDeep: string; orange: string; orangeLight: string; yellow: string; tiffanyBlue: string; tiffanyDark: string; tiffanyDeep: string; tiffany: string; greenDeep: string; green: string; greenLight: string; blueDeep: string; blue: string; blueLight: string; }; background: { shadow: string; header: string; surfaceSuccess: string; surfaceWarn: string; surfaceDanger: string; inversion: string; cardHover: string; card: string; tertiaryHover: string; tertiary: string; celesteBlue: string; basic: string; page: string; secondary: string; primary: string; }; status: { pressDanger: string; hoverDanger: string; danger: string; pressSuccess: string; hoverSuccess: string; success: string; pressWarn: string; hoverWarn: string; warn: string; }; text: { staticBlack: string; staticWhite: string; inversion: string; tertiary: string; secondary: string; primary: string; }; basic: { disable: string; press: string; hover: string; tertiary: string; secondary: string; primaryLight: string; primary: string; }; }; }
/**
   * Получение цветов из всех палитр в зависимости от преданного режима
   * */
getCurrentColorsByMode<M extends ThemeModes = ThemeModes>(mode: M): { omega: OmegaColors[M]; uikit: UikitColors[M]; }
/**
   * Установка цветового режима
   * */
setMode(mode: ThemeModes): void
/**
   * Сброс цветового режима на системный
   * */
resetModeToSystem(): void
/**
   * Является ли текущий режим системным
   * */
get isSystemMode(): boolean
private getSystemMode(): ThemeModes | undefined
/**
   * Подписка на измения режима и цветов (см. События). Возвращает функцию отписки
   * */
subscribe(fn: Observer<[ThemeServiceEvents]>): () => void
}
export type ThemeModes = keyof typeof THEME_MODES;
}
declare module "mf_1488_core/NavBarService" {
type HookReturnType<S> = ValueType<S> & SetterType<S> & InitialSetterType<S>;
type ValueType<S> = {
  [Prop in keyof S]: S[Prop];
};
type SetterType<S> = {
  [Prop in keyof S as `set${Capitalize<Prop & string>}`]: (value: S[Prop]) => void;
};
type InitialSetterType<S> = {
  [Prop in keyof S as `reset${Capitalize<Prop & string>}`]: () => void;
};
type PartOfState<S, K extends keyof S> = Pick<S, K>;
type WritableReactNavBarStateType = Omit<WritableNavBarStateType, 'title'> & {
  title: import("react").ReactNode;
};
type WritableNavBarStateType = Omit<NavBarStateType, 'isVisible'>;
/** @deprecated Для управления состоянием используйте хук `useState` из `@common/NavBarService` */
const useNavBarBehavior: () => HookReturnType<PartOfState<ReactNavBarStateType, "behavior">>
const useNavBarBoundTitle: (title?: import("react").ReactNode, titleElementRef?: import('react').RefObject<HTMLHeadingElement>, isLoading?: boolean) => void
/** @deprecated Для управления состоянием используйте хук `useState` из `@common/NavBarService` */
const useNavBarButtons: () => HookReturnType<PartOfState<ReactNavBarStateType, "buttons">>
/** @deprecated Для управления состоянием используйте хук `useState` из `@common/NavBarService` */
const useNavBarGoBackAction: () => HookReturnType<PartOfState<ReactNavBarStateType, "goBackAction">>
/** @deprecated Для управления состоянием используйте хук `useState` из `@common/NavBarService` */
const useNavBarHasCustomTitle: () => HookReturnType<PartOfState<ReactNavBarStateType, "hasCustomTitle">>
const useNavBarIsTitleStayInContent: () => boolean
/** @deprecated Для управления состоянием используйте хук `useState` из `@common/NavBarService` */
const useNavBarIsVisible: () => { isVisible: boolean; setIsVisible: (value: boolean) => undefined; }
const useNavBarEnabled: () => boolean
const useNavBarState: () => { resetState: (key?: "title" | "behavior" | "buttons" | "goBackAction" | "goBackIconColor" | "hasCustomTitle" | "noColor" | "replaceWithHeader" | "noTransparency" | "noAutofocus" | "targetIntersectionRef" | undefined) => void; setState: (increment: Partial<WritableReactNavBarStateType>) => void; state: ReactNavBarStateType; hideForCurrentRoute: () => void; showForCurrentRoute: () => void; hideForRoute: (routes: string | string[]) => void; showForRoute: (routes: string | string[]) => void; }
/** @deprecated Для управления состоянием используйте хук `useState` из `@common/NavBarService` */
const useNavBarNoColor: () => HookReturnType<PartOfState<ReactNavBarStateType, "noColor">>
/** @deprecated Для управления состоянием используйте хук `useState` из `@common/NavBarService` */
const useNavBarReplaceWithHeader: () => HookReturnType<PartOfState<ReactNavBarStateType, "replaceWithHeader">>
/** @deprecated Для управления состоянием используйте хук `useState` из `@common/NavBarService` */
const useNavBarTitle: () => HookReturnType<PartOfState<ReactNavBarStateType, "title">>
const DEFAULT_STATE: NavBarStateType
const NAVBAR_HEIGHT: 56
const SCROLL_DELAY: 40
const navBarService: INavBarService<NavBarStateType, WritableNavBarStateType> & NavBarStateType
export type BehaviorType = 'static' | 'dynamic';
export type ButtonType = {
  'data-test-id'?: string;
  iconType: string | import("react").ReactNode;
  id: string;
  onClick?: () => void;
  title: string;
  disabled?: boolean;
  fillIcon?: boolean;
};
export type GoBackActionType = () => void;
export type NavBarStateType = {
  /** Модель поведения компонента NavBar */
  behavior: BehaviorType;

  /** Кнопки, которые необходимо показывать в правой части NavBar'а */
  buttons: ButtonType[];

  /** Перегрузка обработки нажатия кнопки "назад" */
  goBackAction: GoBackActionType | null;

  /** Цвет кнопок в NavBar */
  goBackIconColor: string;

  /** Если true — тип поля title отличается от строки */
  hasCustomTitle: boolean;

  /** Нужно ли показывать NavBar */
  isVisible: boolean;

  /** Если true — делает NavBar прозрачным */
  noColor: boolean;

  /** Нужно ли автоматически показывать компонент Header, NavBar скрыт */
  replaceWithHeader: boolean;

  /** Содержимое заголовка */
  title: Record<any, any> | string | number | boolean | null | undefined;

  /** Если true — оставляет цвет NavBar-а и убирает прозрачность. По умолчанию false */
  noTransparency: boolean;

  noAutofocus: boolean;

  /** Ref элемента. При пересечении его с viewport цвет кнопок и title NavBar-a меняется на противоположный */
  targetIntersectionRef: import("react").RefObject<HTMLElement> | null | undefined;
};
export type ReactNavBarStateType = Omit<NavBarStateType, 'title'> & {
  title: import("react").ReactNode;
};
}
declare module "mf_1488_core/NativeSettingsService" {
class NativeSettingsService {
constructor(private config: Config)
private static instance: NativeSettingsService
private _features: AppFeatures
static getInstance(config: Config): NativeSettingsService
private isValidVersion(): false | boolean
 request(): undefined
get features(): AppFeatures
}
type AppFeatures = {
  [key: string]: Record<string, boolean> | boolean;
};
type Config = {
  coreSettings: CoreSettingsService;
  webViewService: WebViewAdapter;
};
class CoreSettingsService<V extends CoreSetting = CoreSetting> extends SettingsBase<V> {
constructor(storageKey: string)
serviceName: string
static instance: CoreSettingsService<string>
static getInstance(storageKey: string): CoreSettingsService<string>
filter(groupName: string): boolean
}
type CoreSetting = string;
class SettingsBase<V extends string> extends ObservableMap<string, Record<string, V>> {
constructor(private _storageKey: string)
get storageKey(): string
mergeCachedSettings(settings: Settings<V>): void
getSettingFromLocalStorage(groupName: string, settingName: string): V
setSettingToLocalStorage(groupName: string, settingName: string, value: V): void
removeSettingFromLocalStorage(groupName: string, settingName: string): void
getAllCachedSettings(): [string, Record<string, V>][]
get(groupName: string): { [x: string]: V; } & { [key: string]: V; }
}
class ObservableMap<K = any, V = any> extends Map<K, V> {
constructor(entries?: [K, V][] | null)
private subject: IObservable<[ObservableMapEvent<K, V>]>
private readonly updateEventInstance: UpdateEventInstance<any, any>
createEvent(type: ObservableMapEvent['type'], key?: K, value?: V): DefaultEvent<K, V>
set(key: K, value: V): this
delete(key: K): false | boolean
clear(): undefined
toJSON(): [K, V][]
toString(): string
fromString(data: string): void | undefined
private merge(newMap: Map<K, V>): void
subscribe(fn: EventFunction<K, V>, deps?: K[]): () => void
unsubscribe(fn: (event: ObservableMapEvent<K, V>) => void): void
track(fn: EventFunction<K, V>): { get: (name: K) => V | undefined; unsubscribe: () => void; reset: () => void; }
}
interface IObservable<T extends [...any]> {
  subscribe(fn: Observer<T>): () => void;
  unsubscribe(fn: Observer<T>): void;
  unsubscribeAll(): void;
  emit(...args: T): void;
}
type Observer<T extends [...any]> = {
  (...args: T): void;
  comparator?: (...args: T) => boolean;
};
class UpdateEventInstance<K extends string = any, V = any> {
constructor(private subject: IObservable<any[]>)
private valuesStack: Partial<Record<K, V>>
readonly debounce: (this: UpdateEventInstance<any, any>) => void
private createCallback(): (this: UpdateEventInstance) => void
private createEvent(): UpdateEvent
private addValue(key: K, value: V): void
send(key: K, value: V): void
}
type UpdateEvent<V extends Record<string, any> = Record<string, any>> = {
  type: 'update';
  values: V;
};
type ObservableMapEvent<K = any, V = any> = DefaultEvent<K, V> | UpdateEvent;
type DefaultEvent<K = any, V = any> = SetEvent<K, V> | DeleteEvent<K, V> | ClearEvent<K>;
type SetEvent<K, V> = {
  key: K;
  type: 'set';
  oldValue: V | undefined;
  value: V;
};
type DeleteEvent<K, V> = {
  key: K;
  type: 'delete';
  oldValue: V | undefined;
};
type ClearEvent<K> = {
  keys: Set<K>;
  type: 'clear';
};
type EventFunction<K, V> = {
  (event: ObservableMapEvent<K, V>): void;
  comparator?: (event: ObservableMapEvent<K, V>) => boolean;
};
type Settings<V extends string> = {
  [key: string]: {
    [key: string]: V;
  };
};
class WebViewAdapter {
constructor(private _platforms?: any)
private subscriptionsMap: Map<string, Set<Subscription<any>>>
private currentPlatform: any
private pageStateHandlerWasSent: boolean
/**
   * Функция слушатель события MessageEvent<{ type: string; data: T, platform: 'ios_h' }>.
   * Событие обязательно должно иметь type - по нему производится подписка, и поле data, которое может быть
   * типизировано пользователем через Generic
   * @param {WebViewEvent} event - прослушиваемое событие
   * @private
   */
private listener(event: WebViewEvent): void
/**
   * Вспомогательный метод, который при регистрации подписки на событие создает функцию возвращающую ошибку по таймауту.
   * В случае подписки с callback возвращается ошибка new Error, в случае подписки без callback - Promise.reject.
   * После возникновения ошибки по таймауту подписка удаляется из subscriptionsMap.
   * @param {string} type - тип события
   * @param {Subscription} subscription - объект подписки
   * @return {number} - timeoutId функции setTimeout
   * @private
   */
private registerEventTimeout(type: string, subscription: Subscription): number | undefined
/**
   * Метод для отправки сообщения от ИБ к WebView.
   * Перед отправкой переданные данные(data) будут преобразованы в JSON с помощью JSON.stringify.
   * @param {string} key - название хэндлера
   * @param data - данные для отправки.
   */
send(key: string, data?: any): void
/**
   * Метод подписки на события от WebView.
   * Событие должно иметь вид {type: string; data: T}. Параметр data можно типизировать через Generic.
   *
   * Подписка осуществляется по type. Можно передать строку для подписки на одно событие
   * или массив строк для подписки на несколько событий.
   * @param props
   * @property {object} props
   * @property {string | string[]} props.types - типы события или тип события
   * @property {WebViewPlatform | WebViewPlatform[] | undefined} props.platforms - параметр позволяющий задать платформу или набор платформ для которых будет осуществлена подписка. Если = undefined, то все платформы считаются разрешенными.
   * @property {boolean | undefined} props.isOnce - частота прослушивания события. Если передан callback, то можно указать прослушивается событие единожды при isOnce=true(default) или будет прослушиваться постоянно при isOnce=false. Если callback не передан, то будет возвращаться Promise, и isOnce будет автоматически = true.
   * @property {number | undefined} props.timeout - таймаут в мс, по истечению которого, если не будет получено событие, вернется ошибка. В случае подписки с callback возвращается ошибка new Error, в случае подписки без callback - Promise.reject.
   * @property {(data: T) => void} props.callback - callback функция, которая будет вызвана при получении события типа type.
   * @return {[(() => void), Promise<T>]} - возвращается кортеж из функции unsubscribe и Promise<T> (если не был передан callback) или undefined (если был передан callback). Promise разрешится при получении события или будет отклонен по истечении timeout (если передан)
   */
subscribe<T>(props: SubscribeWithoutCallback): [() => void, Promise<T> | undefined]
/**
   * Метод подписки на события от WebView.
   * Событие должно иметь вид {type: string; data: T}. Параметр data можно типизировать через Generic.
   *
   * Подписка осуществляется по type. Можно передать строку для подписки на одно событие
   * или массив строк для подписки на несколько событий.
   *
   * @param props
   * @property {object} props
   * @property {string | string[]} props.types - типы события или тип события
   * @property {WebViewPlatform | WebViewPlatform[] | undefined} props.platforms - параметр позволяющий задать платформу или набор платформ для которых будет осуществлена подписка. Если = undefined, то все платформы считаются разрешенными.
   * @property {boolean | undefined} props.isOnce - частота прослушивания события. Если передан callback, то можно указать прослушивается событие единожды при isOnce=true(default) или будет прослушиваться постоянно при isOnce=false. Если callback не передан, то будет возвращаться Promise, и isOnce будет автоматически = true.
   * @property {number | undefined} props.timeout - таймаут в мс, по истечению которого, если не будет получено событие, вернется ошибка. В случае подписки с callback возвращается ошибка new Error, в случае подписки без callback - Promise.reject.
   * @property {(data: T) => void} props.callback - callback функция, которая будет вызвана при получении события типа type.
   * @return {[(() => void), undefined]} - возвращается кортеж из функции unsubscribe и Promise<T> (если не был передан callback) или undefined (если был передан callback). Promise разрешится при получении события или будет отклонен по истечении timeout (если передан)
   */
subscribe<T>(props: SubscribeWithCallback<T>): [() => void, undefined]
/**
   * Метод подписки на события от WebView.
   * Событие должно иметь вид {type: string; data: T}. Параметр data можно типизировать через Generic.
   *
   * Подписка осуществляется по type. Можно передать строку для подписки на одно событие
   * или массив строк для подписки на несколько событий.
   *
   * В случае передачи callback, возвращается кортеж из функции отписки от прослушивания событий unsubscribe и undefined.
   *
   * Если callback не передан, то метод возвращает кортеж из функции unsubscribe и Promise<T>. Promise разрешится при
   * получении события или будет отклонен по истечении timeout (если передан). В случае работы с промисами, isOnce всегда считается равным true.
   * @param props
   * @property {object} props
   * @property {string | string[]} props.types - типы события или тип события
   * @property {WebViewPlatform | WebViewPlatform[] | undefined} props.platforms - параметр позволяющий задать платформу или набор платформ для которых будет осуществлена подписка. Если = undefined, то все платформы считаются разрешенными.
   * @property {boolean | undefined} props.isOnce - частота прослушивания события. Если передан callback, то можно указать прослушивается событие единожды при isOnce=true(default) или будет прослушиваться постоянно при isOnce=false. Если callback не передан, то будет возвращаться Promise, и isOnce будет автоматически = true.
   * @property {number | undefined} props.timeout - таймаут в мс, по истечению которого, если не будет получено событие, вернется ошибка. В случае подписки с callback возвращается ошибка new Error, в случае подписки без callback - Promise.reject.
   * @property {(data: T) => void} props.callback - callback функция, которая будет вызвана при получении события типа type.
   * @return {[(() => void), any]} - возвращается кортеж из функции unsubscribe и Promise<T> (если не был передан callback) или undefined (если был передан callback). Promise разрешится при получении события или будет отклонен по истечении timeout (если передан)
   */
subscribe<T>(props: any): [() => void, any]
/**
   * Метод отписки от прослушивания событий.
   * @param {string[]} types - типы событий
   * @param {string} id - уникальный идентификатор подписки
   */
private unsubscribe({ types, id }: { types: string[]; id: string }): void
/**
   * Поддерживаемые платформы
   * @returns {{readonly HYBRID_IOS: "HYBRID_IOS", readonly HYBRID_ANDROID: "HYBRID_ANDROID", readonly LUNA_ANDROID: "LUNA_ANDROID", readonly LUNA_IOS: "LUNA_IOS", readonly AURORA: "AURORA"}}
   */
get platforms(): { readonly LUNA_IOS: "LUNA_IOS"; readonly LUNA_ANDROID: "LUNA_ANDROID"; readonly HYBRID_ANDROID: "HYBRID_ANDROID"; readonly HYBRID_IOS: "HYBRID_IOS"; readonly AURORA: "AURORA"; }
/**
   * Метод позволяет получить текущую платформу
   * @returns {"LUNA_IOS" | "HYBRID_IOS" | "HYBRID_ANDROID" | "LUNA_ANDROID" | "AURORA"}
   */
getCurrentPlatform(): any
pageStateHandler(source: 'LIGHT' | 'MAIN' | 'CHILD'): void
}
type WebViewPlatform = ValueOf<typeof WEB_VIEW_PLATFORMS>;
const WEB_VIEW_PLATFORMS: { readonly LUNA_IOS: "LUNA_IOS"; readonly LUNA_ANDROID: "LUNA_ANDROID"; readonly HYBRID_ANDROID: "HYBRID_ANDROID"; readonly HYBRID_IOS: "HYBRID_IOS"; readonly AURORA: "AURORA"; }
type WebViewEvent<T = any> = MessageEvent<{ type: string; data: T }>;
type Subscription<T = any> = {
  id: string;
  promise?: {
    resolve: PromiseResolve;
    reject: PromiseReject;
  };
  isOnce: boolean;
  timeout?: number;
  timeoutId?: number;
  callback?: (data: T) => void;
};
type PromiseResolve = <T>(value: T | PromiseLike<T>) => void;
type PromiseReject = (reason?: any) => void;
type SubscribeWithoutCallback = {
  types: string | string[];
  platforms?: WebViewPlatform | WebViewPlatform[];
  isOnce?: boolean;
  timeout?: number;
};
type SubscribeWithCallback<T> = SubscribeWithoutCallback & {
  callback: (data: T) => void;
};
const nativeSettingsService: NativeSettingsService
}
declare module "mf_1488_core/ServiceLocator" {
class ServiceContainer<Descriptor extends ServiceContainerDescriptor = ServiceContainerDescriptor> {
constructor({ resolver }: ServiceContainerOptions)
private readonly resolver: Resolver
getClass<Token extends ServiceToken<Descriptor>>(token: Token): ConstructorType<Descriptor[Token]>
getService<Token extends ServiceToken<Descriptor>>(token: Token): ServiceInstance<Token, Descriptor>
}
interface ServiceContainerDescriptor extends ServiceContainerCore {}
class HttpClient implements HttpInstance {
constructor(config?: HttpRequestConfig)
protected readonly instance: Axios
public defaults: HttpDefaults
/**
   * Метод для регистрации интерцептора на стадии Request
   * @param {any} onFulfilled - функция обработки успешного результата
   * @param {any} onRejected - функция обработки ошибки
   * @returns {InterceptorIdRequest} - числовой id интерсептора
   */
public registerRequestInterceptor({
    onFulfilled,
    onRejected,
  }: InterceptorOptions<HttpInternalRequestConfig>): InterceptorIdRequest
/**
   * Метод для регистрации интерцептора на стадии Response
   * @param {any} onFulfilled - функция обработки успешного результата
   * @param {any} onRejected -  функция обработки ошибки
   * @returns {InterceptorIdResponse} - числовой id интерсептора
   */
public registerResponseInterceptor({
    onFulfilled,
    onRejected,
  }: InterceptorOptions<HttpResponse>): InterceptorIdResponse
/**
   * Метод для удаления Request интерцептора из цепочки обработчиков по id
   * @param {InterceptorIdRequest} interceptorId
   */
public unregisterRequestInterceptor(interceptorId: InterceptorIdRequest): void
/**
   * Метод для удаления Response интерцептора из цепочки обработчиков по id
   * @param {InterceptorIdRequest} interceptorId
   */
public unregisterResponseInterceptor(interceptorId: InterceptorIdResponse): void
/**
   * Метод для удаления всех интерцепторов
   */
public unregisterAllInterceptors(): void
/**
   * Метод позволяет создать валидный uri исходя из переданных в config параметров (url, params и тд)
   * @param {HttpRequestConfig} config
   * @returns {string}
   */
getUri(config?: HttpRequestConfig): string
request<T = any, R = HttpResponse<T>, D = any>(config: HttpRequestConfig<D>): Promise<R>
options<T = any, R = HttpResponse<T>, D = any>(url: string, config?: HttpRequestConfig<D>): Promise<R>
get<T = any, R = HttpResponse<T>, D = any>(url: string, config?: HttpRequestConfig<D>): Promise<R>
head<T = any, R = HttpResponse<T>, D = any>(url: string, config?: HttpRequestConfig<D>): Promise<R>
patch<T = any, R = HttpResponse<T>, D = any>(url: string, data?: D, config?: HttpRequestConfig<D>): Promise<R>
post<T = any, R = HttpResponse<T>, D = any>(url: string, data?: D, config?: HttpRequestConfig<D>): Promise<R>
put<T = any, R = HttpResponse<T>, D = any>(url: string, data?: D, config?: HttpRequestConfig<D>): Promise<R>
delete<T = any, R = HttpResponse<T>, D = any>(url: string, config?: HttpRequestConfig<D>): Promise<R>
patchForm<T = any, R = HttpResponse<T>, D = any>(url: string, data: D | undefined, config: HttpRequestConfig<D> | undefined): Promise<R>
postForm<T = any, R = HttpResponse<T>, D = any>(url: string, data: D | undefined, config: HttpRequestConfig<D> | undefined): Promise<R>
putForm<T = any, R = HttpResponse<T>, D = any>(url: string, data: D | undefined, config: HttpRequestConfig<D> | undefined): Promise<R>
}
interface HttpInstance extends Omit<Axios, 'interceptors'> {
  registerRequestInterceptor: UseInterceptor<HttpInternalRequestConfig>;
  registerResponseInterceptor: UseInterceptor<HttpResponse>;
}
interface UseInterceptor<V> {
  (options: InterceptorOptions<V>): number;
}
type InterceptorOptions<V> = { onFulfilled?: FulfilledCallback<V>; onRejected?: RejectedCallback };
interface FulfilledCallback<T> {
  (value: T): T | Promise<T>;
}
interface RejectedCallback<E = any, R = any> {
  (error: E): R;
}
type HttpInternalRequestConfig<D = any> = import('axios').InternalAxiosRequestConfig<D>;
type HttpResponse<T = any, D = any> = import('axios').AxiosResponse<T, D>;
type HttpDefaults = import('axios').AxiosDefaults;
type HttpRequestConfig<D = any> = import('axios').AxiosRequestConfig<D>;
type InterceptorIdRequest = InterceptorId<'request'>;
type InterceptorId<T extends keyof Interceptors> = ReturnType<Interceptors[T]['use']>;
type Interceptors = Axios['interceptors'];
type InterceptorIdResponse = InterceptorId<'response'>;
class AnalyticsService {
constructor(analytics: Analytics[])
private analytics: Analytics[]
/** Публичный метод для получения экземпляра определенной метрики */
public getTarget<T extends TargetServices>(service: T): SelectedService<T> | null
/** Публичный метод для отправки события во все инициализированные экземпляры метрик, по согласованному контракту */
public send(action: AnalyticsAction): void
}
interface Analytics {
  /**
   * Метод для отправки события в аналитику
   */
  send(action: AnalyticsAction): void;
}
type AnalyticsAction = {
  /** Обязательные поля для отправки события */
  target: string;
  stream: string;
  product: string;
  /** Нужно только для метода userParams модуля ym */
  parameter?: {
    name: string;
    value: string;
  };
  /** Любые необходимые данные для захвата события */
} & Record<string, unknown>;
/** Список ключей подключаемых метрик */
enum TargetServices {
  YM = 'YM',
}
/** Генерация динамически возвращаемого типа для метода `getTarget` */
type SelectedService<S extends TargetServices> = S extends TargetServices ? YMService<S> : never;
type YMService<S extends TargetServices> = S extends TargetServices.YM ? typeof yandexMetrics : never;
const yandexMetrics: YandexMetrics
class YandexMetrics implements Analytics {
constructor(counterId: number)
public readonly counterId: number
public hit<CTX = unknown>(url: string, options?: ym.HitOptions<CTX>): void
public userParams({ stream, product, parameter }: AnalyticsAction): void
public reachGoal({ target: targetName, stream, product, ...restData }: AnalyticsAction): void
public send(action: AnalyticsAction): void
}
class Router<S, H extends RouterHistory<S>> implements RouterHistory<S> {
constructor(private subject$: IObservable<[void]>, private history: H)
private activeKeyForPop: string | null | undefined
location: Location<S>
stack: Stack<S>
get prevLocation(): null | Location<S>
get nextLocation(): null | Location<S>
get length(): number
get action(): Action
go: (delta: number) => void
goForward: () => void
goBack: () => void
createHref: (location: LocationDescriptorObject<S>) => string
block: (prompt?: string | boolean | ListenerFunction<string | false | void, S> | undefined) => UnregisterCallback
listen: (listener: ListenerFunction<void, S>) => UnregisterCallback
push: (path: LocationDescriptor<S> | URL, state?: unknown) => void
replace: (path: LocationDescriptor<S> | URL, state?: unknown) => void
}
interface RouterHistory<S = LocationState> {
  length: number;
  action: Action;
  replace(path: string | LocationDescriptor<S> | URL, state?: unknown): void;
  push(path: string | LocationDescriptor<S> | URL, state?: unknown): void;
  go(delta: number): void;
  goBack(): void;
  goForward(): void;
  listen(listener: ListenerFunction<void, S>): UnregisterCallback;
  block(prompt?: boolean | string | ListenerFunction<string | false | void, S>): UnregisterCallback;
  createHref(location: LocationDescriptorObject<S>): string;
  location: Location<S>;
}
type LocationState = { [k: string]: any };
type Action = 'PUSH' | 'POP' | 'REPLACE';
type LocationDescriptor<S = LocationState> = string | LocationDescriptorObject<S>;
interface LocationDescriptorObject<S = LocationState> {
  pathname?: string;
  search?: string;
  state?: S;
  hash?: string;
  key?: string;
}
type ListenerFunction<R = void, S = LocationState> = (location: Location<S>, action: Action) => R;
interface Location<S = LocationState> {
  pathname: string;
  search: string;
  hash: string;
  key?: string;
  state: S;
}
type UnregisterCallback = () => void;
type Stack<S> = Array<Location<S>>;
interface IObservable<T extends [...any]> {
  subscribe(fn: Observer<T>): () => void;
  unsubscribe(fn: Observer<T>): void;
  unsubscribeAll(): void;
  emit(...args: T): void;
}
type Observer<T extends [...any]> = {
  (...args: T): void;
  comparator?: (...args: T) => boolean;
};
class WebViewAdapter {
constructor(private _platforms?: any)
private subscriptionsMap: Map<string, Set<Subscription<any>>>
private currentPlatform: any
private pageStateHandlerWasSent: boolean
/**
   * Функция слушатель события MessageEvent<{ type: string; data: T, platform: 'ios_h' }>.
   * Событие обязательно должно иметь type - по нему производится подписка, и поле data, которое может быть
   * типизировано пользователем через Generic
   * @param {WebViewEvent} event - прослушиваемое событие
   * @private
   */
private listener(event: WebViewEvent): void
/**
   * Вспомогательный метод, который при регистрации подписки на событие создает функцию возвращающую ошибку по таймауту.
   * В случае подписки с callback возвращается ошибка new Error, в случае подписки без callback - Promise.reject.
   * После возникновения ошибки по таймауту подписка удаляется из subscriptionsMap.
   * @param {string} type - тип события
   * @param {Subscription} subscription - объект подписки
   * @return {number} - timeoutId функции setTimeout
   * @private
   */
private registerEventTimeout(type: string, subscription: Subscription): number | undefined
/**
   * Метод для отправки сообщения от ИБ к WebView.
   * Перед отправкой переданные данные(data) будут преобразованы в JSON с помощью JSON.stringify.
   * @param {string} key - название хэндлера
   * @param data - данные для отправки.
   */
send(key: string, data?: any): void
/**
   * Метод подписки на события от WebView.
   * Событие должно иметь вид {type: string; data: T}. Параметр data можно типизировать через Generic.
   *
   * Подписка осуществляется по type. Можно передать строку для подписки на одно событие
   * или массив строк для подписки на несколько событий.
   * @param props
   * @property {object} props
   * @property {string | string[]} props.types - типы события или тип события
   * @property {WebViewPlatform | WebViewPlatform[] | undefined} props.platforms - параметр позволяющий задать платформу или набор платформ для которых будет осуществлена подписка. Если = undefined, то все платформы считаются разрешенными.
   * @property {boolean | undefined} props.isOnce - частота прослушивания события. Если передан callback, то можно указать прослушивается событие единожды при isOnce=true(default) или будет прослушиваться постоянно при isOnce=false. Если callback не передан, то будет возвращаться Promise, и isOnce будет автоматически = true.
   * @property {number | undefined} props.timeout - таймаут в мс, по истечению которого, если не будет получено событие, вернется ошибка. В случае подписки с callback возвращается ошибка new Error, в случае подписки без callback - Promise.reject.
   * @property {(data: T) => void} props.callback - callback функция, которая будет вызвана при получении события типа type.
   * @return {[(() => void), Promise<T>]} - возвращается кортеж из функции unsubscribe и Promise<T> (если не был передан callback) или undefined (если был передан callback). Promise разрешится при получении события или будет отклонен по истечении timeout (если передан)
   */
subscribe<T>(props: SubscribeWithoutCallback): [() => void, Promise<T> | undefined]
/**
   * Метод подписки на события от WebView.
   * Событие должно иметь вид {type: string; data: T}. Параметр data можно типизировать через Generic.
   *
   * Подписка осуществляется по type. Можно передать строку для подписки на одно событие
   * или массив строк для подписки на несколько событий.
   *
   * @param props
   * @property {object} props
   * @property {string | string[]} props.types - типы события или тип события
   * @property {WebViewPlatform | WebViewPlatform[] | undefined} props.platforms - параметр позволяющий задать платформу или набор платформ для которых будет осуществлена подписка. Если = undefined, то все платформы считаются разрешенными.
   * @property {boolean | undefined} props.isOnce - частота прослушивания события. Если передан callback, то можно указать прослушивается событие единожды при isOnce=true(default) или будет прослушиваться постоянно при isOnce=false. Если callback не передан, то будет возвращаться Promise, и isOnce будет автоматически = true.
   * @property {number | undefined} props.timeout - таймаут в мс, по истечению которого, если не будет получено событие, вернется ошибка. В случае подписки с callback возвращается ошибка new Error, в случае подписки без callback - Promise.reject.
   * @property {(data: T) => void} props.callback - callback функция, которая будет вызвана при получении события типа type.
   * @return {[(() => void), undefined]} - возвращается кортеж из функции unsubscribe и Promise<T> (если не был передан callback) или undefined (если был передан callback). Promise разрешится при получении события или будет отклонен по истечении timeout (если передан)
   */
subscribe<T>(props: SubscribeWithCallback<T>): [() => void, undefined]
/**
   * Метод подписки на события от WebView.
   * Событие должно иметь вид {type: string; data: T}. Параметр data можно типизировать через Generic.
   *
   * Подписка осуществляется по type. Можно передать строку для подписки на одно событие
   * или массив строк для подписки на несколько событий.
   *
   * В случае передачи callback, возвращается кортеж из функции отписки от прослушивания событий unsubscribe и undefined.
   *
   * Если callback не передан, то метод возвращает кортеж из функции unsubscribe и Promise<T>. Promise разрешится при
   * получении события или будет отклонен по истечении timeout (если передан). В случае работы с промисами, isOnce всегда считается равным true.
   * @param props
   * @property {object} props
   * @property {string | string[]} props.types - типы события или тип события
   * @property {WebViewPlatform | WebViewPlatform[] | undefined} props.platforms - параметр позволяющий задать платформу или набор платформ для которых будет осуществлена подписка. Если = undefined, то все платформы считаются разрешенными.
   * @property {boolean | undefined} props.isOnce - частота прослушивания события. Если передан callback, то можно указать прослушивается событие единожды при isOnce=true(default) или будет прослушиваться постоянно при isOnce=false. Если callback не передан, то будет возвращаться Promise, и isOnce будет автоматически = true.
   * @property {number | undefined} props.timeout - таймаут в мс, по истечению которого, если не будет получено событие, вернется ошибка. В случае подписки с callback возвращается ошибка new Error, в случае подписки без callback - Promise.reject.
   * @property {(data: T) => void} props.callback - callback функция, которая будет вызвана при получении события типа type.
   * @return {[(() => void), any]} - возвращается кортеж из функции unsubscribe и Promise<T> (если не был передан callback) или undefined (если был передан callback). Promise разрешится при получении события или будет отклонен по истечении timeout (если передан)
   */
subscribe<T>(props: any): [() => void, any]
/**
   * Метод отписки от прослушивания событий.
   * @param {string[]} types - типы событий
   * @param {string} id - уникальный идентификатор подписки
   */
private unsubscribe({ types, id }: { types: string[]; id: string }): void
/**
   * Поддерживаемые платформы
   * @returns {{readonly HYBRID_IOS: "HYBRID_IOS", readonly HYBRID_ANDROID: "HYBRID_ANDROID", readonly LUNA_ANDROID: "LUNA_ANDROID", readonly LUNA_IOS: "LUNA_IOS", readonly AURORA: "AURORA"}}
   */
get platforms(): { readonly LUNA_IOS: "LUNA_IOS"; readonly LUNA_ANDROID: "LUNA_ANDROID"; readonly HYBRID_ANDROID: "HYBRID_ANDROID"; readonly HYBRID_IOS: "HYBRID_IOS"; readonly AURORA: "AURORA"; }
/**
   * Метод позволяет получить текущую платформу
   * @returns {"LUNA_IOS" | "HYBRID_IOS" | "HYBRID_ANDROID" | "LUNA_ANDROID" | "AURORA"}
   */
getCurrentPlatform(): any
pageStateHandler(source: 'LIGHT' | 'MAIN' | 'CHILD'): void
}
type WebViewPlatform = ValueOf<typeof WEB_VIEW_PLATFORMS>;
const WEB_VIEW_PLATFORMS: { readonly LUNA_IOS: "LUNA_IOS"; readonly LUNA_ANDROID: "LUNA_ANDROID"; readonly HYBRID_ANDROID: "HYBRID_ANDROID"; readonly HYBRID_IOS: "HYBRID_IOS"; readonly AURORA: "AURORA"; }
type WebViewEvent<T = any> = MessageEvent<{ type: string; data: T }>;
type Subscription<T = any> = {
  id: string;
  promise?: {
    resolve: PromiseResolve;
    reject: PromiseReject;
  };
  isOnce: boolean;
  timeout?: number;
  timeoutId?: number;
  callback?: (data: T) => void;
};
type PromiseResolve = <T>(value: T | PromiseLike<T>) => void;
type PromiseReject = (reason?: any) => void;
type SubscribeWithoutCallback = {
  types: string | string[];
  platforms?: WebViewPlatform | WebViewPlatform[];
  isOnce?: boolean;
  timeout?: number;
};
type SubscribeWithCallback<T> = SubscribeWithoutCallback & {
  callback: (data: T) => void;
};
class FeatureToggleService<T extends string = string> extends WebStorageCacheSingle<boolean> {
constructor(private featureList: Feature<T>[], storage: Storage)
private localMap: Map<string, Feature<T>>
get(featureName: T): boolean
get list(): Feature<T>[]
get defaultMap(): Map<string, Feature<T>>
toggle(featureName: T): void
}
class WebStorageCacheSingle<V = unknown> extends ObservableMap<string, V> implements Cache {
constructor(private name: string, private storage: WebStorage)
private subscriberOnStorage: (event: StorageEvent) => void
private recoverStorage(): void
private onChange: (event: ObservableMapEvent) => void
}
class ObservableMap<K = any, V = any> extends Map<K, V> {
constructor(entries?: [K, V][] | null)
private subject: IObservable<[ObservableMapEvent<K, V>]>
private readonly updateEventInstance: UpdateEventInstance<any, any>
createEvent(type: ObservableMapEvent['type'], key?: K, value?: V): DefaultEvent<K, V>
set(key: K, value: V): this
delete(key: K): false | boolean
clear(): undefined
toJSON(): [K, V][]
toString(): string
fromString(data: string): void | undefined
private merge(newMap: Map<K, V>): void
subscribe(fn: EventFunction<K, V>, deps?: K[]): () => void
unsubscribe(fn: (event: ObservableMapEvent<K, V>) => void): void
track(fn: EventFunction<K, V>): { get: (name: K) => V | undefined; unsubscribe: () => void; reset: () => void; }
}
class UpdateEventInstance<K extends string = any, V = any> {
constructor(private subject: IObservable<any[]>)
private valuesStack: Partial<Record<K, V>>
readonly debounce: (this: UpdateEventInstance<any, any>) => void
private createCallback(): (this: UpdateEventInstance) => void
private createEvent(): UpdateEvent
private addValue(key: K, value: V): void
send(key: K, value: V): void
}
type UpdateEvent<V extends Record<string, any> = Record<string, any>> = {
  type: 'update';
  values: V;
};
type ObservableMapEvent<K = any, V = any> = DefaultEvent<K, V> | UpdateEvent;
type DefaultEvent<K = any, V = any> = SetEvent<K, V> | DeleteEvent<K, V> | ClearEvent<K>;
type SetEvent<K, V> = {
  key: K;
  type: 'set';
  oldValue: V | undefined;
  value: V;
};
type DeleteEvent<K, V> = {
  key: K;
  type: 'delete';
  oldValue: V | undefined;
};
type ClearEvent<K> = {
  keys: Set<K>;
  type: 'clear';
};
type EventFunction<K, V> = {
  (event: ObservableMapEvent<K, V>): void;
  comparator?: (event: ObservableMapEvent<K, V>) => boolean;
};
interface Cache<K extends string | number = string, V = unknown> {
  get(key: K): V | undefined;
  set(key: K, value: V, ...args: [...any]): this;
  has(key: K): boolean;
  delete(key: K): void;
  forEach(cb: (value: V, key: K) => void): void;
  clear(): void;
  readonly size: number;
}
type WebStorage = KnownKeys<Storage>;
type KnownKeys<T> = {
  [K in keyof T as string extends K ? never : number extends K ? never : K]: T[K];
};
type Feature<T = string> = {
  name: T;
  active: boolean;
  description?: string;
};
class CoreSettingsService<V extends CoreSetting = CoreSetting> extends SettingsBase<V> {
constructor(storageKey: string)
serviceName: string
static instance: CoreSettingsService<string>
static getInstance(storageKey: string): CoreSettingsService<string>
filter(groupName: string): boolean
}
type CoreSetting = string;
class SettingsBase<V extends string> extends ObservableMap<string, Record<string, V>> {
constructor(private _storageKey: string)
get storageKey(): string
mergeCachedSettings(settings: Settings<V>): void
getSettingFromLocalStorage(groupName: string, settingName: string): V
setSettingToLocalStorage(groupName: string, settingName: string, value: V): void
removeSettingFromLocalStorage(groupName: string, settingName: string): void
getAllCachedSettings(): [string, Record<string, V>][]
get(groupName: string): { [x: string]: V; } & { [key: string]: V; }
}
type Settings<V extends string> = {
  [key: string]: {
    [key: string]: V;
  };
};
class HealthchecksService<V extends HealthcheckSetting = HealthcheckSetting> extends SettingsBase<V> {
constructor(storageKey: string)
serviceName: string
static instance: HealthchecksService<HealthcheckSetting>
static getInstance(storageKey: string): HealthchecksService<HealthcheckSetting>
filter(groupName: string): boolean
}
type HealthcheckSetting = (typeof ACCESS_MODES)[keyof typeof ACCESS_MODES];
const ACCESS_MODES: { readonly msa: "msa"; readonly legacy: "legacy"; readonly hidden: "hidden"; readonly disabled: "disabled"; }
class SettingsDataService<V extends string> {
constructor(private services: SettingsService<V>[], private httpClient: HttpClient)
distributeData(data: Settings<V>): void
/**
   * Метод позволяющий запросить группу(ы) настроек.
   * При передаче пустого массива групп настроек выполняется запрос всех существующих групп, привязанных к роли
   *
   * В неавторизованной зоне возможно выполнение только GET-запроса, в авторизованной - GET и POST.
   * Для запроса большого количества настроек рекомендуется использовать POST-запрос, т.к. при отправке GET-запроса есть вероятность получить
   * ошибку о превышении лимита на размер заголовков/тела запроса.
   *
   */
 requestSettings(groups: string[], method?: MethodValues, params?: RequestParams): Promise<void>
/**
   * @deprecated
   * */
getAllSettingsAndHealthchecksFromServices(): {}
}
interface SettingsService<V extends string> extends SettingsBase<V> {
  serviceName: string;
  filter(groupName: string): boolean;
  mergeCachedSettings(settings: Settings<V>): void;
}
type MethodValues = Method[keyof Method];
type Method = typeof METHOD;
const METHOD: { readonly GET: "GET"; readonly POST: "POST"; }
type RequestParams = {
  clientId?: string;
  roles?: string[];
  shouldSetTimeout?: boolean;
  segment?: number;
};
class EventBus<Events extends EventsObjectType> {
constructor()
static getCommonInstance(): EventBus<MappedType<EventBusCommonEvents>>
private static getEventName<E extends string | number | symbol>(event: E): string | string[]
/** Event listener func.
   * Нужна, чтобы достать имя события из контекста import('eventemitter2').EventEmitter2, ВАЖНА для подписки событий по маске
   */
private static getListener<C extends CallbackFunction>(cb: C): (this: import('eventemitter2').Listener, payload: EventFunctionPayload<C>) => void
private static commonInstance: EventBus<MappedType<EventBusCommonEvents>>
private readonly $emitter: import('eventemitter2').EventEmitter2
get emitter(): import('eventemitter2').EventEmitter2
off<E extends WithMask<keyof Events>>(event: E, cb: EventBusListener<Events, E>): void
on<E extends WithMask<keyof Events>>(event: E, cb: EventBusListener<Events, E>): () => import('eventemitter2').EventEmitter2
emit<E extends keyof Events>(event: E, payload: EventBusListenerPayload<Events, E>): boolean
}
type EventsObjectType = Record<string, CallbackFunction>;
type CallbackFunction<T = any> = (payload: T, event?: import('eventemitter2').event | import('eventemitter2').eventNS) => void;
type EventFunctionPayload<C extends CallbackFunction> = C extends (payload: infer P) => void ? P : never;
interface EventBusCommonEvents {
  'async.PORTFOLIO_UPDATE': (payload: boolean) => void;
  'is-user-logged-event': (isUserLogged: boolean) => void;
}
type WithMask<EventName extends number | string | symbol> = EventName extends string
  ? EventName extends `${infer ModuleName}.${infer EventName}`
    ? `${ModuleName}.${EventName}` | `${ModuleName}.*`
    : EventName & string
  : never;
type EventBusListener<Events extends EventsObjectType, Event extends string> =
  IsMask<Event> extends true
    ? (payload: CheckEventMaskPayload<Events, Event>, event?: import('eventemitter2').event | import('eventemitter2').eventNS) => void
    : Event extends Keys<Events>
      ? Events[Event]
      : CallbackFunction;
type IsMask<T extends string> = T extends `${string}*${string}` ? (T extends `*${string}` ? never : true) : false;
type Keys<Events extends EventsObjectType> = keyof Events;
type CheckEventMaskPayload<
  Events extends EventsObjectType,
  Event extends string,
  K extends Keys<Events> = Keys<Events>,
> = K extends Template<Event> ? (MaskMatch<K, Event> extends true ? EventBusListenerPayload<Events, K> : never) : never;
type Template<T, P extends string = '*'> = T extends `${infer A}${P}${infer B}${P}${infer C}`
  ? `${A}${string}${B}${string}${C}`
  : T extends `${infer A}${P}${infer B}`
    ? `${A}${string}${B}`
    : T;
type MaskMatch<T, M> = IsMultiMask<M> extends true ? true : SegmentCount<T> extends SegmentCount<M> ? true : false;
type IsMultiMask<T> = T extends `${string}**` ? true : false;
type SegmentCount<T> = T extends `${string}.${string}.${string}` ? 3 : T extends `${string}.${string}` ? 2 : 1;
type EventBusListenerPayload<Events extends EventsObjectType, E extends Keys<Events>> = EventFunctionPayload<
  Events[E]
>;
interface ToastManager<P> {
  create(data: P): ToastId;

  update(id: ToastId, data: Partial<P>): void;

  delete(id: ToastId): boolean;

  clear(): void;

  isActive(id: ToastId): boolean;
}
type ToastId = number;
type ToastData = {
  /** Основной текст */
  title?: import('react').ReactNode;
  /**
   * Тип отображения тоста
   * @default brand
   * */
  type?: 'brand' | 'success' | 'info' | 'warning' | 'critical' | 'draft';
  /** Доп описание под текстом */
  description?: import('react').ReactNode;
  button?: {
    /** Текст кнопки */
    text: string;
  };
  /** Иконка слева */
  icon?: import('react').ReactNode;
  /** Показать кнопку для возможности закрытия тоста пользователем */
  withCloseButton?: boolean;
  /** Функция, отрабатывает при нажатии на кнопку */
  onClickButton?: () => void;
  /** Функция, отрабатывает при закрытии тоста */
  onClose?: () => void;
  /**
   * Автозакрытие тоста по таймауту
   * */
  closeTimeout?: number;
};
class HcmsService implements IHcmsService {
constructor({ httpInstance, persistStorageKey, queryClientConfig }: ConstructorProps)
private readonly http: HttpClient
private readonly queryClient: import('react-query').QueryClient
private readonly persistStorageKey: string | undefined
private readonly relativePathRegex: RegExp
private readonly idKey: string
public readonly hcmsUrl: string
private createHCMSUrl(project: string, model: string, itemId?: string): string
private replaceHCMSHostTemplate(link: string): string
private changeRelativePaths<Data>(data: Data): Data
private fetchHCMSContent<Content>(project: string, model: string, itemId?: string): Promise<Content>
private getKey(project: string, model: string, itemId?: string): string[] | undefined
dehydrateQueryClient(): void
 getContent<Content = any, Error = any>({
    project,
    model,
    itemId,
    cacheOptions,
  }: GetContentProps<Content, Error>): Promise<Content>
resetContent({ project, model, itemId, filters, options }: ResetContentProps): Promise<void>
removeContent({ project, model, itemId, filters }: ResetContentProps): void
}
interface IHcmsService {
  getContent: <Content, Error>(props: GetContentProps<Content, Error>) => Promise<Content>;
  dehydrateQueryClient: () => void;
  resetContent(props: ResetContentProps): Promise<void>;
  removeContent(props: RemoveContentProps): void;
}
type GetContentProps<Content, Error> = KeyProps & {
  cacheOptions?: import('react-query').FetchQueryOptions<Content, Error, Content>;
};
type KeyProps = {
  project: string;
  model: string;
  itemId?: string;
};
type ResetContentProps = KeyProps & {
  filters?: import('react-query/types/core/utils').QueryFilters;
  options?: import('react-query/types/core/types').ResetOptions;
};
type RemoveContentProps = KeyProps & {
  filters?: import('react-query/types/core/utils').QueryFilters;
};
type ConstructorProps = {
  httpInstance: HttpClient;
  queryClientConfig?: QueryClientConfig;
  persistStorageKey?: string;
};
type QueryClientConfig = {
  queryCache?: import('react-query/types/core/queryCache').QueryCache;
  mutationCache?: import('react-query/types/core/mutationCache').MutationCache;
  defaultOptions?: import('react-query/types/core/types').DefaultOptions;
};
class PortfolioActive implements PortfolioAdapter {
constructor(private activeService: PortfolioActiveApiService, private cacheService: PortfolioCacheWithState)
public subscribe: (fn: Observer<[PortfolioCacheWithStateStruct]>, options?: MethodOptions | undefined) => () => void
public allowedRefetchTypes: readonly ["INVEST_CONTRACT"]
public get<K extends PortfolioActiveProductType[]>(productTypes: K, options?: MethodOptions): Promise<Result<PortfolioActiveStruct, (typeof ProductKeyMapByType)[K[number]][]> & PortfolioState>
/**
   * EXPERIMENTAL
   * @param {K} productTypes
   */
public refetch<K extends typeof this.allowedRefetchTypes>(productTypes: K): void
}
interface PortfolioAdapter {
  get(...args: unknown[]): Promise<unknown>;
  subscribe: (fn: Observer<[unknown]>) => () => void;
}
class PortfolioActiveApiService implements PortfolioService<PortfolioActiveStruct> {
constructor(private coreSettings: CoreSettingsService)
private getPortfolioActive(requestProductTypes: PortfolioActiveProductType[]): PortfolioActiveResponseDTO
private filterResponse(types: PortfolioActiveProductType[], data: Omit<PortfolioActiveResponseDTO, 'loadStatus'>): PortfolioActiveStruct
private getPortfolioActiveWithRetry(productTypes: PortfolioActiveProductType[], callback?: cacheCallback, refetchCount?: any): Promise<PortfolioActiveStruct>
public get(productTypes: PortfolioActiveProductType[], callback?: cacheCallback): Promise<PortfolioActiveStruct>
}
interface PortfolioService<Data extends Record<string, unknown>> {
  get(...args: unknown[]): Promise<Data>;
}
type PortfolioActiveStruct = Pick<PortfolioActiveProductList, ValueOf<typeof ProductKeyMapByType>>;
type PortfolioActiveProductList = {
  accounts: Record<string, Account>;
  deposits: Record<string, Deposit>;
  cards: Record<string, Card>;
  metalAccounts: Record<string, Account>;
  investAgreements: Record<string, Invest>;
  loans: Record<string, Loan>;
  insurances: Record<string, InvesmentLifeInsurance>;
  packages: Record<string, Package>;
  relations: Relation[];
  productAggregationInfoDTO: ProductAggregationInfoDTO;
  thirdClientCards: Record<string, Card>;
  loyaltyPrograms: Record<string, LoyaltyProgram>;
  wallets: Record<string, any>;
  escrowAccounts: Record<string, Account>;
  npfAccounts: Record<string, any>;
  technicalAccounts: Record<string, any>;
  technicalCards: Record<string, any>;
  investmentContracts: Record<string, any>;
  packagesSecondLevel: Record<string, PackageSecondLevel>;
  ibsContracts: Record<string, any>;
  pifs: Record<string, any>;
};
interface Account {
  active: boolean;
  isArrested: boolean;
  publicId: string;
  balance: MoneyAmount;
  closeDate: string;
  endDate: string;
  // id
  key: string;
  mainPage: boolean;
  name: string;
  // Account Number
  number: string;
  order: number;
  status: AccountStatus;
  type: ProductType;
  openDate: string;
  classType: string;
  statusDisplayName: string;
  alias?: string;
  productState?: string;
  actualTime?: string;
  /**
   * @deprecated system should not be used, use systemCode
   */
  system?: string;
  systemCode: SYSTEM_CODE;
  inMigrationProcess?: boolean;
  overdraft?: number;
  branch?: string;
  subProductType?: string;
  debitOperation?: boolean;
}
interface MoneyAmount {
  amount: number;
  currency: CurrencyNameISO;
}
type CurrencyNameISO =
  | 'RUB'
  | 'RUR'
  | 'USD'
  | 'EUR'
  | 'GBP'
  | 'CHF'
  | 'SEK'
  | 'JPY'
  | 'CNY'
  // металлы
  | 'XAU'
  | 'XAG'
  | 'XPT'
  | 'XPD'
  | 'AMD';
/**
 * Статус счета.
 * CLOSED - Закрыт.
 * OPEN - Открыт.
 * LOCKED - Блокирован.
 * INACTIVE - Неактивен.
 * RESERVED - Зарезервирован.
 * CLOSING - Закрывается.
 * ARREST - Арест.
 */
type AccountStatus = 'CLOSED' | 'OPEN' | 'LOCKED' | 'INACTIVE' | 'RESERVED' | 'CLOSING' | 'ARREST';
type ProductType =
  | 'UNDEFINED'
  | 'MASTER_ACCOUNT'
  | 'MASTER_ACCOUNT_CARD'
  | 'SETTLEMENT_ACCOUNT'
  | 'METALL_ACCOUNT'
  | 'INVESTMENT_ACCOUNT'
  | 'SAVING_ACCOUNT'
  | 'LOAN_ACCOUNT'
  | 'TrivialAccount'
  | 'CARD_ACCOUNT'
  | 'DEBET_CARD'
  | 'DEBET_CARD_ACCOUNT'
  | 'MULTY_CURRENCY_DEBET_CARD'
  | 'MULTY_CURRENCY_DEBET_CARD_ACCOUNT'
  | 'CREDIT_CARD'
  | 'CREDIT_CARD_ACCOUNT'
  | 'DEPOSIT'
  | 'DEPOSIT_ACCOUNT'
  | 'MulticurrencyDeposit'
  | 'MulticurrencyDepositAccount'
  | 'CREDIT'
  | 'CREDIT_ACCOUNT'
  | 'CREDIT_LINE'
  | 'PIGGY_BANK'
  | 'CreditLineAccount'
  | 'MORTGAGE'
  | 'BankProductCollection'
  | 'Autopayment'
  | 'BrokerageInvestmentAccount'
  | 'BrokerageDepoAccount'
  | 'FinancialInstrument'
  | 'UserPersonalInfo'
  | 'CustomerQualificationByPayrollInfo'
  | 'CURRENT_ACCOUNT'
  | 'ESCROW'
  | 'INVESTMENT_LIFE_INSURANCE'
  | 'SAFE_BOX'
  | 'MONEY_BOX_PLUS'
  | 'VTB_ACCOUNT'
  | 'INSURANCE';
enum SYSTEM_CODE {
  UNDEFINED,
  IRBIS,
  OPENWAY,
  BISQUIT,
  PROFILE,
  M_BANK,
  Z_FRONT,
  CFT,
  OPENWAY_NEW,
  NPF,
  OPENWAY_MBANK,
  SOGAZ_LIFE,
  USMZ,
  CFT_LOAN,
  DIGR,
  INSURANCE_STORAGE,
  POCHTA_BANK,
  OPENWAY_VTB,
  PPOP,
  LOYALTY,
  IBS,
  INS_EXTERNAL_CONTRACT,
  SIGMA_GF,
}
interface Deposit {
  active: boolean;
  balance: MoneyAmount;
  openDate: string;
  closeDate: string;
  endDate: string;
  key: string;
  publicId: string;
  mainPage: boolean;
  name: string;
  number: string;
  order: number;
  status: ContractStatus;
  type: ProductType;
  rate: number;
  classType: string;
  statusDisplayName: string;
  alias?: string;
  savingGoal?: SavingGoalType;
  monthProfit?: number;
  ver?: number;
  productState?: string;
  actualTime?: string;
  /**
   * @deprecated system should not be used, use systemCode
   */
  system?: string;
  systemCode: SYSTEM_CODE;
  planningAccruedInterestEndMonth?: number;
  inMigrationProcess?: boolean;
  branch?: string;
  subProductType?: string;
}
/**
 * Статус договора.
 * CLOSED - Закрыт.
 * OPEN - Открыт.
 */
declare type ContractStatus = 'CLOSED' | 'OPEN';
type SavingGoalType = {
  accountPublicId: string;
  endDate: string;
  goalName: string;
  goalAmount: number;
  startDate: string;
  category?: string;
  startSum?: number;
  status?: string;
};
interface Card {
  key: string;
  publicId: string;
  order: number;
  type: ProductType;
  name: string;
  number: string;
  paySystem: PaySystem;
  amount: MoneyAmount;
  bonusProgram: string;
  design: string;
  icon: string;
  threadClient: boolean;
  active: boolean;
  mainPage: boolean;
  status: string;
  classType: string;
  statusDisplayName: string;
  cardHolder: string;
  alias?: string;
  actualTime?: string;
  productState?: string;
  cardHolderClientId?: string;
  thirdClient?: boolean;
  // openDate: string;
  accountKey: string; // Всегда есть у вложенных карт, отсутствует у карт без связей
  emosible: string;
  parentKey?: string;
  minNextPaymentAmount: number;
  nextPaymentDate: string;
  pastDueTotal: number;
  creditLimit: number;
  minNextPaymentAmountWithInstallment?: number;
  totalLiability: number;
  multiCurrencyCard?: MoneyAmount[];
  openDate?: string;
  closeDate?: string;
  isVirtualCard?: boolean;
  /**
   * @deprecated system should not be used, use systemCode
   */
  system?: string;
  systemCode: SYSTEM_CODE;
  cardReissuedStatus?: number;
  isPersonPersonalized?: boolean;
  category?: string;
  accountHolder?: string;
  accountHolderClientId?: string;
  isThirdClientCard?: boolean;
  logisticStatusCode?: string;
  ownFunds?: {
    amount: number;
    currency: string;
  };
}
type PaySystem = 'VISA' | 'MC' | 'MIR';
interface Invest {
  active: boolean;
  balance: MoneyAmount;
  key: string;
  publicId: string;
  mainPage: boolean;
  name: string;
  number: string;
  order: number;
  relativeRevaluation: number;
  revaluation: number;
  status: AccountStatus;
  type: ProductType;
  productState?: string;
  actualTime?: string;
  /**
   * @deprecated system should not be used, use systemCode
   */
  system?: string;
  systemCode: SYSTEM_CODE;
  openDate: undefined;
  alias?: string;
  isQi?: boolean;
  subContractKind?: number;
  contractType: 'IndividualContract' | 'BrokerContract';
}
interface Loan {
  account: string;
  active: boolean;
  balance: MoneyAmount;
  closeDate: string;
  endDate: string;
  key: string;
  publicId: string;
  loantype: LoanType;
  mainPage: boolean;
  name: string;
  nextPaymentAmount: number;
  nextPaymentDate: string;
  nextPaymentEndDate: string;
  order: string;
  past: boolean;
  pastSumm: number;
  status: ContractStatus;
  type: ProductType;
  number: string;
  openDate: string;
  organisationUnit: string;
  classType: string;
  statusDisplayName: string;
  alias?: string;
  productState?: string;
  actualTime?: string;
  /**
   * @deprecated system should not be used, use systemCode
   */
  system?: string;
  systemCode: SYSTEM_CODE;
  inMigrationProcess?: boolean;
  branch?: string;
  subProductType?: string;
}
type LoanType =
  | 'KN'
  | 'MORTGAGE'
  | 'AVTO'
  | 'UNDEFINED'
  | 'REVOLVING_CREDIT_LINE_SUB_ACCOUNT'
  | 'REVOLVING_CREDIT_LINE'
  | 'REVOLVING_CREDIT_LINE_PMT'
  | 'SUB_ACCOUNT'
  | 'INSTALLMENT_LOAN'
  | 'DEMAND_LOAN'
  | 'CREDIT_OVERDRAFT_PROTECTION'
  | 'OVERDRAFT_RC'
  | 'COMERCIAL_LOAN'
  | 'CREDIT_BALANCE'
  | 'CREDIT_CARD'
  | 'CREDIT_CARD_24';
interface InvesmentLifeInsurance {
  status: string;
  publicId: string;
  contractNumber: string;
  actualTime: string;
  productState: string;
  key: string;
  order: number;
  mainPage: boolean;
  classType: string;
  name: string;
  statusDisplayName: string;
  /**
   * @deprecated system should not be used, use systemCode
   */
  system?: string;
  systemCode: SYSTEM_CODE;
  detailAction: string;
  type: ProductType;
  number: string;
  balance: {
    currency: string;
    amount: number;
  };
  active: boolean;
  openDate: string;
  endDate: string;
  isArrested: boolean;
  isFavourite: boolean;
}
interface Package {
  active: boolean;
  actualTime: string;
  balance?: number;
  bonusOptions?: BonusOption[];
  closeDate?: string;
  endDate: string;
  startDate: string;
  fio?: string;
  id: string;
  miles?: number;
  bonusAmount?: number;
  name: string;
  title?: 'Package';
  bonusAmountAccount?: string;
  milesAccount?: string;
  balanceAccount?: string;
}
interface BonusOption {
  optionId: string;
  optionName: string;
  startDate: string;
  stopDate: string;
}
interface Relation {
  type: RelationType;
  parentId: string;
  childId: string;
  role: string;
}
type RelationType =
  | 'CARD_ACCOUNT'
  | 'CARD_MASTER_ACCOUNT'
  | 'CARD_LOAN'
  | 'LOAN_ACCOUNT'
  | 'DEPOSITE_ACCOUNT'
  | 'CARD_MAINCARD';
interface ProductAggregationInfoDTO {
  credit: BaseAggregationType;
  products: ProductAggregationProduct[];
  self: BaseAggregationType;
  summary: BaseAggregationType;
  currencyBalanceList: CurrencyBalanceItem[];
}
type BaseAggregationType = {
  amount: number;
  converted: boolean;
  currency: CurrencyNameISO;
};
type ProductAggregationProduct = {
  id: string;
  publicId?: string;
  productBalances: ProductBalance[];
  productName: string;
  productType: ProductType;
};
type ProductBalance = {
  amount: number;
  amountRUB?: number;
  balanceCategory: string;
  currency: CurrencyNameISO;
};
type CurrencyBalanceItem = {
  currency: string;
  amount: number;
  productCategory: ProductCategory;
  converted: boolean;
};
type ProductCategory = typeof SUMMARY_CATEGORY | typeof CREDIT_CATEGORY | typeof SELF_CATEGORY;
const SUMMARY_CATEGORY: "SUMMARY"
const CREDIT_CATEGORY: "CREDIT"
const SELF_CATEGORY: "SELF"
interface LoyaltyProgram {
  name?: string;
  code?: string;
  status?: string;
  accounts?: LoyaltyAccount[];
  options?: LoyaltyOption[];
  cards?: LoyaltyBonusCard[];
  isActive?: boolean;
  categories?: LoyaltyCategory[];
}
interface LoyaltyAccount {
  accountNumber?: string;
  currency?: string;
  balance?: number;
  productId?: string;
}
interface LoyaltyOption {
  name?: string;
  code?: string;
  startDate?: string;
  closeDate?: string;
  createTime?: string;
}
interface LoyaltyBonusCard {
  maskedNumber?: string;
  expiryDate?: string;
  status?: string;
  isBlocked?: boolean;
  timestamp?: string;
  dpan?: string;
}
interface LoyaltyCategory {
  id?: string;
  code?: string;
  startDate?: string;
  endDate?: string;
  createTime?: string;
  operatorId?: string;
  initiatorService?: string;
  system?: string;
  categoryAttributes?: LoyaltyCategoryAttributes;
  additionalParameters?: LoyaltyCategoryAdditionalParameters[];
}
interface LoyaltyCategoryAttributes {
  name?: string;
  rate?: number;
  cap?: number;
  mcc?: number[];
  description?: string;
}
interface LoyaltyCategoryAdditionalParameters {
  name?: string;
  value?: string;
}
interface PackageSecondLevel {
  id?: string;
  name?: string;
  active?: boolean;
  startDate?: string;
  endDate?: string;
  closeDate?: string;
  actualTime?: string;
  productState?: ProductState;
  system?: PackageSecondLevelSystem;
  systemCode?: SYSTEM_CODE;
}
type ProductState =
  | 'PRODUCT_ACTUAL'
  | 'BACK_SYSTEM_NOT_READY'
  | 'BACK_SYSTEM_ERROR'
  | 'BACK_SYSTEM_OFFLINE'
  | 'ALL_SYSTEM_OFFLINE'
  | 'BANK_RELEASE';
type PackageSecondLevelSystem =
  | SubSystems
  | 'USMZ'
  | 'DIGR'
  | 'POCHTA_BANK'
  | 'OPENWAY_VTB'
  | 'PPOP'
  | 'LOYALITY'
  | 'IBS'
  | 'INS_EXTERNAL_CONTRACT'
  | 'SIGMA_GF'
  | 'PPRS'
  | 'PPCF';
type SubSystems =
  | 'BISQUIT'
  | 'CFT'
  | 'IRBIS'
  | 'M_BANK'
  | 'NPF'
  | 'OPENWAY'
  | 'OPENWAY_MBANK'
  | 'OPENWAY_NEW'
  | 'PROFILE'
  | 'SERVICE_BALANCE'
  | 'SOGAZ_LIFE'
  | 'UNDEFINED'
  | 'CFT_LOAN'
  | 'Z_FRONT'
  | 'INSURANCE_STORAGE';
const ProductKeyMapByType: { readonly CARD: "cards"; readonly INSURANCE: "insurances"; readonly INVEST_PRODUCT: "investAgreements"; readonly LOAN: "loans"; readonly LOYALTY_PROGRAM: "loyaltyPrograms"; readonly METAL: "metalAccounts"; readonly PACKAGE: "packages"; readonly SAVING: "deposits"; readonly WALLET: "wallets"; readonly ACCOUNT: "accounts"; readonly ESCROW: "escrowAccounts"; readonly NPF_ACCOUNT: "npfAccounts"; readonly THIRD_CLIENT_CARD: "thirdClientCards"; readonly TECHNICAL_CARD: "technicalCards"; readonly TECHNICAL_ACCOUNT: "technicalAccounts"; readonly INVEST_CONTRACT: "investmentContracts"; readonly PACKAGE_SECOND_LEVEL: "packagesSecondLevel"; readonly IBS_CONTRACT: "ibsContracts"; readonly PIF: "pifs"; }
type PortfolioActiveProductType =
  | 'ACCOUNT'
  | 'CARD'
  | 'SAVING'
  | 'LOAN'
  | 'INSURANCE'
  | 'METAL'
  | 'INVEST_PRODUCT'
  | 'WALLET'
  | 'PACKAGE'
  | 'LOYALTY_PROGRAM'
  | 'ESCROW'
  | 'THIRD_CLIENT_CARD'
  | 'NPF_ACCOUNT'
  | 'TECHNICAL_CARD'
  | 'TECHNICAL_ACCOUNT'
  | 'INVEST_CONTRACT'
  | 'IBS_CONTRACT'
  | 'PIF'
  | 'PACKAGE_SECOND_LEVEL';
type PortfolioActiveResponseDTO = PortfolioActiveProductList & PortfolioActiveState;
type PortfolioActiveState = {
  loadStatus: 'LOADED' | 'LOADING';
};
type cacheCallback = (
  data: PortfolioActiveStruct,
  isLoading?: boolean,
  isError?: boolean,
  noEmit?: boolean,
) => void;
class PortfolioCacheWithState extends PortfolioCache<PortfolioCacheWithStateStruct> {
constructor()
subscribeOverride(fn: Observer<[PortfolioCacheWithStateStruct]>, options?: MethodOptions): () => void
toCacheOverride(data: PortfolioActiveStruct, isLoading?: boolean, isError?: boolean, noEmit?: any): void
fromCacheOverride(keys: Array<keyof PortfolioCacheWithStateStruct>, options?: MethodOptions): Pick<PortfolioCacheWithStateStruct, any> | null
}
/**
 * Не использовать как универсальный кэш, решение требует переработки
 * @deprecated
 */
class PortfolioCache<Data extends Record<string, unknown>> {
constructor(private defaultValue?: Data)
private cache: Map<keyof Data, Data[keyof Data]>
private subject$: IObservable<[Data]>
subscribe(fn: Observer<[Data]>): () => void
toCache(data: Data, noEmit?: any): undefined
fromCache<Keys extends Array<keyof Data>>(keys: Keys): Result<Data, Keys> | null
invalidateCache(): void
}
type Result<Data extends Record<string, unknown>, K extends Array<keyof Data>> = K['length'] extends 0
  ? Data
  : Pick<Data, K[number]>;
type PortfolioCacheWithStateStruct = PortfolioActiveStruct & PortfolioState;
type PortfolioState = { _state?: PortfolioStateItems };
type PortfolioStateItems = { [K in keyof PortfolioActiveStruct]: ProductState_1 };
type ProductState_1 = {
  isLoading: boolean;
  isError: boolean;
  isRequested: boolean;
};
type MethodOptions = {
  withState?: boolean;
};
class PortfolioArchive implements PortfolioAdapter {
constructor(private service: PortfolioArchiveService, private cacheService: PortfolioCacheWithState, eventBus: EventBus<MappedType<EventBusCommonEvents>>)
public subscribe: (fn: Observer<[PortfolioCacheWithStateStruct]>, options?: MethodOptions | undefined) => () => void
private currentPromise: Promise<PortfolioActiveProductList> | null
public get<K extends PortfolioArchiveProductType[]>(productTypes: K, options?: MethodOptions): Promise<Result<PortfolioArchiveStruct, (typeof ProductKeyMapByType_1)[K[number]][]>>
}
class PortfolioArchiveService implements PortfolioService<PortfolioArchiveProductList> {
constructor()
private getPortfolioArchive(): PortfolioActiveResponseDTO
private getPortfolioArchiveWithRetry(callback?: cacheCallback_1, refetchCount?: any): Promise<PortfolioArchiveProductList>
public get(callback?: cacheCallback_1): Promise<PortfolioArchiveProductList>
}
type PortfolioArchiveProductList = PortfolioActiveProductList;
type cacheCallback_1 = (
  data: PortfolioActiveStruct,
  isLoading?: boolean,
  isError?: boolean,
  noEmit?: boolean,
) => void;
type PortfolioArchiveProductType = PortfolioActiveProductType;
type PortfolioArchiveStruct = PortfolioActiveStruct;
const ProductKeyMapByType_1: { readonly CARD: "cards"; readonly INSURANCE: "insurances"; readonly INVEST_PRODUCT: "investAgreements"; readonly LOAN: "loans"; readonly LOYALTY_PROGRAM: "loyaltyPrograms"; readonly METAL: "metalAccounts"; readonly PACKAGE: "packages"; readonly SAVING: "deposits"; readonly WALLET: "wallets"; readonly ACCOUNT: "accounts"; readonly ESCROW: "escrowAccounts"; readonly NPF_ACCOUNT: "npfAccounts"; readonly THIRD_CLIENT_CARD: "thirdClientCards"; readonly TECHNICAL_CARD: "technicalCards"; readonly TECHNICAL_ACCOUNT: "technicalAccounts"; readonly INVEST_CONTRACT: "investmentContracts"; readonly PACKAGE_SECOND_LEVEL: "packagesSecondLevel"; readonly IBS_CONTRACT: "ibsContracts"; readonly PIF: "pifs"; }
class PortfolioCurrencies extends PortfolioCache<CurrenciesStruct> implements PortfolioAdapter {
constructor(private service: PortfolioCurrenciesService)
private currentPromise: Promise<CurrenciesResponseDTO> | null
 get<K extends (keyof CurrenciesStruct)[]>(keys: K): Promise<Result<CurrenciesStruct, K>>
}
type CurrenciesStruct = CurrenciesResponseDTO;
type CurrenciesResponseDTO = {
  currencies: Currency[];
};
type Currency = CurrencyBase | CurrencyBankRated;
type CurrencyBase = {
  symbol?: string;
  id: string;
  sell: number;
  buy: number;
  displayCode?: string;
  description?: string;
  shortName?: string;
  multiplier?: number;
  preciousMetal?: boolean;
  isCbRate?: boolean;
  cbTrend: 'DROP' | 'INCREASE' | 'NOT_CHANGED' | 'UNKNOWN';
};
type CurrencyBankRated = CurrencyBase & {
  updateTime?: string;
  sellTrend: 'DROP' | 'INCREASE' | 'NOT_CHANGED';
  buyTrend: 'DROP' | 'INCREASE' | 'NOT_CHANGED';
};
class PortfolioCurrenciesService implements PortfolioService<CurrenciesResponseDTO> {
constructor()
protected getPortfolioCurrencies(params?: GetPortfolioCurrencies): CurrenciesResponseDTO
public get(): Promise<CurrenciesResponseDTO>
}
type GetPortfolioCurrencies = {
  queryParams?: GetPortfolioCurrenciesParamsDTO;
};
type GetPortfolioCurrenciesParamsDTO = {
  currency_cb: boolean;
};
class UserService {
constructor(service: typeof userSegmentService, private coreSettingsService: CoreSettingsService)
private role: Role | "UNSET"
private accessMode: "UNSET" | AccessMode
private readonly privateUserPackage: UserSegmentService
private isDULValid: boolean
private isDNTValid: boolean
private readOnlyReasonCode: ReadOnlyReasonCode | null
private static instance: UserService
static getInstance(): UserService
get userPackage(): UserSegmentService
/**
   * Метод для установки значения поля isDNTValid
   */
private setIsDNTValid(): void
/**
   * Метод для установки значения поля readOnlyReasonCode
   * @returns {ReadOnlyReasonCode | null}
   * @private
   */
private setReadOnlyReasonCode(): ReadOnlyReasonCode | null
/**
   * Метод для установки значения поля isDULValid (валидность документов удостоверяющих личность)
   */
private setIsDULValid(): undefined
/**
   * Метод возвращает роль пользователя, если значение не установлено, вернется 'UNSET'
   * @returns {Role | "UNSET"}
   */
getRole(): Role | "UNSET"
/**
   * Метод для установки роли пользователя, для сброса значения ставится 'UNSET'
   * Устанавливается при перезагрузке страницы в инициализации публичной зоны, либо при логинизации со страницы авторизации
   * @param {Role | "UNSET"} role
   */
setRole(role: Role | 'UNSET'): void
/**
   * Метод возвращает уровень доступа пользователя, если значение не установлено, вернется 'UNSET'
   * @returns {AccessMode | "UNSET"}
   */
getAccessMode(): "UNSET" | AccessMode
/**
   * Метод для установки уровня доступа пользователя, для сброса значения ставится 'UNSET'
   * @param {AccessMode | "UNSET"} mode
   */
setAccessMode(mode: AccessMode | 'UNSET'): void
/**
   * Метод для получения значения поля isDULValid (валидность документов удостоверяющих личность)
   * @returns {boolean}
   */
getIsDULValid(): boolean
/**
   * Метод для получения значения поля isDNTValid
   * @returns {boolean}
   */
getIsDNTValid(): boolean
/**
   * Метод для получения значения поля readOnlyReasonCode
   * @returns {ReadOnlyReasonCode | null }
   */
getReadOnlyReasonCode(): ReadOnlyReasonCode | null
/**
   * Метод для проверки верхнеуровнего корса на все блокировки
   * @returns {boolean}
   */
isRestrictionsEnable(): boolean
/**
   * Метод для вычисления всех блокировок
   */
checkRestrictions(): undefined
/**
   * Метод для получения приоритетной блокировки
   * @returns {Restriction | null}
   */
getRestriction(): Restriction | ReadOnlyReasonCode | null
/**
   * Данные пользователя, наблюдаемый объект
   * */
data: ObservableObject<Partial<{ maskedTrustedPhoneNumber: string; firstName: string; firstNameLatin: string; lastName: string; lastNameLatin: string; middleName: string; clientId: string; channel: string; thisChannelAccess: string; lastChannelAccess: string; birthday: string; branchBik: string; branchName: string; cardBalanceKindId: string; email: string; phoneMobile: string; phoneWork: string; registrationDate: string; regionCode: string; regionName: string; citizenship: string; gender: string; unc: string; userInfoId: number; accessLevel: "FULL_ACCESS" | "NO_ACCESS" | "NO_ACCESS_IN_CHANNEL" | "READ_ONLY"; hasNpfAccounts: boolean; isFirstVisit: boolean; isNewClient: boolean; hasDko: boolean; isRegionConfirmed: boolean; isVip: boolean; clientAlias: string; segment: UserSegmentType[]; noValidDUL: boolean; noValidDNT: boolean; AdditionalCardPerson: string; category: "CHILD"; userInfoResponseChannel: UserInfoResponseChannel; readOnlyReasonCode: ReadOnlyReasonCode; }>>
/**
   * Метод для обновления данных пользователя (поле data)
   * */
updateData(newData: Partial<IUserData>): void
/**
   * Подписка на изменнения данных пользователя (возвращает функцию для отписки)
   * */
subscribe(onChange: CallbackFn<IUserData>): () => void
/**
   *  Метод для очистки инстанса. Роль и уровень доступа устанавливаются в 'UNSET'. Данные очищаются
   */
clear(): void
}
type Role = (typeof ROLE)[keyof typeof ROLE];
const ROLE: { readonly MAIN: "MAIN"; readonly LITE: "LITE"; readonly CHILD: "CHILD"; }
type AccessMode = (typeof ACCESS_MODE)[keyof typeof ACCESS_MODE];
const ACCESS_MODE: { readonly FULL_ACCESS: "FULL_ACCESS"; readonly NO_ACCESS: "NO_ACCESS"; readonly NO_ACCESS_IN_CHANNEL: "NO_ACCESS_IN_CHANNEL"; }
class UserSegmentService {
constructor(private hcmsService: HcmsService, private analytics: AnalyticsService)
private subject$: IObservable<[UserSegmentServiceEventsType]>
private userPackageCachedPromise: Promise<IUserPackageData | null> | null
private packageId: string
private packageVisualization: { enabled: boolean; segmentId: string; minTitle: string; midTitle: string; maxTitle: string; theme: { LIGHT: { background: { primary: string; secondary?: string | undefined; gradient?: string | undefined; blurBackgroundImage?: string | undefined; }; animation?: { image: string; animationDuration?: AnimationDuration | undefined; } | undefined; }; DARK: { background: { primary: string; secondary?: string | undefined; gradient?: string | undefined; blurBackgroundImage?: string | undefined; }; animation?: { image: string; animationDuration?: AnimationDuration | undefined; } | undefined; }; }; }
private fetchHcmsSegmentationContent(): Promise<UserSegmentHcmsContentResponseType> | undefined
private fetchUserPackages(): Promise<IUserPackageData | null>
/**
   * Метод получения активного пакета пользователя
   * @returns {Promise<IUserPackageData | null>}
   */
public getUserPackages(): Promise<IUserPackageData | null>
public get id(): string
public get visualization(): { enabled: boolean; segmentId: string; minTitle: string; midTitle: string; maxTitle: string; theme: { LIGHT: { background: { primary: string; secondary?: string | undefined; gradient?: string | undefined; blurBackgroundImage?: string | undefined; }; animation?: { image: string; animationDuration?: AnimationDuration | undefined; } | undefined; }; DARK: { background: { primary: string; secondary?: string | undefined; gradient?: string | undefined; blurBackgroundImage?: string | undefined; }; animation?: { image: string; animationDuration?: AnimationDuration | undefined; } | undefined; }; }; }
public subscribe(callback: Observer<[UserSegmentServiceEventsType]>): () => void
public clearState(): void
}
type IUserPackageData = {
  packageList: Package[];
};
type UserSegmentsVisualisationThemeType = {
  LIGHT: ColorModeType;
  DARK: ColorModeType;
};
type ColorModeType = {
  background: { primary: string; secondary?: string; gradient?: string; blurBackgroundImage?: string };
  animation?: AnimationType;
};
type AnimationType = {
  image: string;
  animationDuration?: AnimationDuration;
};
interface AnimationDuration {
  common: number;
  rotate: number;
}
type UserSegmentServiceEventsType = { type: 'set'; payload: string };
type ReadOnlyReasonCode = (typeof READ_ONLY_REASON_CODE)[keyof typeof READ_ONLY_REASON_CODE];
const READ_ONLY_REASON_CODE: { readonly DBO_LOCKED_SLEEPING: "DBO_LOCKED_SLEEPING"; readonly UPDATING_DNT: "UPDATING_DNT"; readonly UPDATING_IMSI: "UPDATING_IMSI"; readonly FRAUD_read_only_standart: "FRAUD_read_only_standart"; readonly FRAUD_read_only_hard: "FRAUD_read_only_hard"; readonly SECURITY_DECISION_ufm_read: "SECURITY_DECISION_ufm_read"; readonly SECURITY_DECISION_skik_read: "SECURITY_DECISION_skik_read"; }
const userSegmentService: UserSegmentService
type Restriction = (typeof RESTRICTION)[keyof typeof RESTRICTION];
const RESTRICTION: { readonly DNT: "DNT"; readonly DUL: "DUL"; }
class ObservableObject<T extends Base> {
constructor(data?: T)
private subject: IObservable<[Events<T, keyof T, T[keyof T]>]>
values: T
get<K extends keyof T>(key: K): T[K]
set<K extends keyof T>(key: K, value: T[K]): void
update(newValues: Partial<T>): void
delete<K extends keyof T>(key: K): void
clear(): void
get size(): number
subscribe(fn: CallbackFn<T>): () => void
unsubscribe(fn: CallbackFn<T>): void
}
type Base = Record<string, unknown>;
type CallbackFn<T extends Base> = (event: Events<T>) => void;
type Events<T extends Base, K extends keyof T = keyof T, V extends T[K] = T[K]> =
  | Set<T, K, V>
  | Update<T>
  | Delete<T, K>
  | Clear<T>;
type Set<T extends Base, K extends keyof T, V extends T[K]> = {
  type: 'set';
  value: V;

  key: K;
  oldValue: V | undefined;
};
type Update<T extends Base> = {
  type: 'update';
  values: T;
  updatedKeys: Array<keyof T>;
};
type Delete<T extends Base, K extends keyof T> = {
  type: 'delete';
  values: Partial<T>;
  key: K;
};
type Clear<T extends Base> = {
  type: 'clear';
  values: Partial<T>;
};
type IUserData = Partial<{
  maskedTrustedPhoneNumber: string;
  firstName: string;
  firstNameLatin: string;
  lastName: string;
  lastNameLatin: string;
  middleName: string;
  clientId: string;
  channel: string;
  thisChannelAccess: string;
  lastChannelAccess: string;
  birthday: string;
  branchBik: string;
  branchName: string;
  cardBalanceKindId: string;
  email: string;
  phoneMobile: string;
  phoneWork: string;
  registrationDate: string;
  regionCode: string;
  regionName: string;
  citizenship: string;
  gender: string;
  unc: string;
  userInfoId: number;
  accessLevel: AccessLevelType;
  hasNpfAccounts: boolean;
  isFirstVisit: boolean;
  isNewClient: boolean;
  hasDko: boolean;
  isRegionConfirmed: boolean;
  isVip: boolean;
  clientAlias: string;
  segment: UserSegmentType[];
  /**
   * Флаг обозначающий текущий статус актуальности ДУЛ
   * true - просрочен
   * false - актуален
   *  */
  noValidDUL: boolean;
  noValidDNT: boolean;
  AdditionalCardPerson: string;
  category: UserCategory;
  userInfoResponseChannel: UserInfoResponseChannel;
  readOnlyReasonCode: ReadOnlyReasonCode;
}>;
type AccessLevelType = (typeof accessLevels)[number];
const accessLevels: readonly ["FULL_ACCESS", "NO_ACCESS", "NO_ACCESS_IN_CHANNEL", "READ_ONLY"]
type UserSegmentType = 'SELF_EMPLOYED' | '203' | '202' | '207' | '208';
type UserCategory = (typeof USER_CATEGORY)[keyof typeof USER_CATEGORY];
const USER_CATEGORY: { readonly CHILD: "CHILD"; }
type UserInfoResponseChannel = 'WEB' | 'MOB' | 'MESSENGER_TELEGRAM' | 'MESSENGER_VK';
class LayoutService<T = string> {
constructor()
private readonly partsMap: PartsMap<T>
showSplash(): void
hideSplash(): void
isVisible(part: PartName): boolean
show(parts: PartName | PartName[], id: T): void
hide(parts: PartName | PartName[], id: T): void
clear(part: PartName): void
subscribe(part: PartName, fn: Observer<[LayoutVisibilityEvent]>): () => void
unsubscribe(part: PartName, fn: Observer<[LayoutVisibilityEvent]>): void
}
class LayoutItemToggle<T> {
constructor(visible?: any)
private subject$: IObservable<[LayoutVisibilityEvent]>
private visible: boolean
private hiddenStack: Set<T>
private add(item: T): undefined | Set<T>
private delete(item: T): boolean
private emitEvent(): void
isVisible(): boolean
getStack(): Set<T>
hide(id: T): undefined
show(id: T): undefined
clearStack(): void
subscribe(fn: Observer<[LayoutVisibilityEvent]>): () => void
unsubscribe(fn: Observer<[LayoutVisibilityEvent]>): void
}
type LayoutVisibilityEvent = { type: 'toggle'; isVisible: boolean };
type PartsMap<T> = Record<PartName, LayoutItemToggle<T>>;
type PartName = ValueOf<typeof LAYOUT_PARTS>;
const LAYOUT_PARTS: { readonly FOOTER: "footer"; readonly HEADER: "header"; readonly TABBAR: "tabBar"; readonly NAVBAR: "navBar"; readonly SIDEBAR: "sidebar"; readonly ASIDE_NAV: "aside_nav"; readonly RIGHT_ASIDE: "right_aside"; readonly SEGMENT_BACKGROUND: "segment_background"; }
class ModalsService extends Observable<ModalItem[]> {
constructor()
private queue: Map<string, ModalItem>
private isInQueue(modalId: ModalId): boolean
private a11yFocusOnAnchor(modalItem: ModalItem): void
get queueValues(): ModalItem[]
get queueIds(): string[]
get isEmpty(): boolean
openModal<I extends ModalItem>(modalItem: I): void
closeModal(modalId?: ModalId): void
clearQueue(): void
}
const Observable: ObservableConstructor
type ObservableConstructor = {
  new <T1>(): IObservable<[T1]>;
  new <T1, T2>(): IObservable<[T1, T2]>;
  new <T1, T2, T3>(): IObservable<[T1, T2, T3]>;
  readonly prototype: IObservable<any>;
};
type ModalItem = MountedModalItem | CreateModalItem;
type MountedModalItem<D = unknown> = {
  a11y?: ModalA11Y;
  /** Уникальный идентификатор */
  id: ModalId;
  data?: D;
};
type ModalA11Y = {
  /** Ссылка на элемент, для фокуса при закрытии модального окна */
  anchorAfterClose?: HTMLElement | null;
};
type ModalId = string;
type CreateModalItem = {
  a11y?: ModalA11Y;
  /** Уникальный идентификатор */
  id: ModalId;
  element: import('react').ReactElement;
};
/**
 * Инструмент для получения манифестов микрофронтенд приложений
 * @example
 * manifest.getScope('platform') // получение всех настроек в скоупе
 * manifest.getUrl('platform', 'mf_1488_admin_panel') // получение урла микрофронта
 * manifest.isMicrofrontendEnabled('platform', 'mf_1488_admin_panel') // получение состояния отображения микрофронта
 * */
class Manifest {
constructor()
/**
   * Получение всех конфигов по имени настройки из core-setting-ов
   * @param {string} scope - название настройки в core-settings без префикса mf_settings_
   * */
public getScope(scope: string): { [x: string]: string; } & { [key: string]: string; }
/**
   * Получение урла микрофронта из скоупа
   * @param {string} scope - название настройки в core-settings без префикса mf_settings_
   * @param {string} name - название микрофронта
   * */
public getUrl(scope: string, name: string): string
/**
   * Получение состояния отображения микрофронта
   * @param {string} scope - название настройки в core-settings без префикса mf_settings_
   * @param {string} name - название микрофронта
   * */
public isMicrofrontendEnabled(scope: string, name: string): boolean
}
const coreSettingsService: CoreSettingsService<string>
class MFLoader {
constructor()
importMF: <M = unknown>(importPath: `${string}/${string}/${string}`, options?: LoadMFOptions) => Promise<M>
}
class ThemeService {
constructor()
private static instance: ThemeService | undefined
public static getInstance(): ThemeService
private static isThemeMode(modeFromStorage: string | null): modeFromStorage is ThemeModes
private theme: DefaultTheme
private isInitiated: boolean
private subject: IObservable<[ThemeServiceEvents]>
private addBrowserModeListener(): void
/**
   * Инициализация сервиса
   * */
init(): undefined
/**
   * Получение текущего цветового режима
   * @return ThemeModes
   * */
get currentMode(): ThemeModes
/**
   * Получение текущих цветов в зависимости от текущего режима
   * */
get currentColors(): { omega: any; uikit: { specialStatic: { primeBackground: string; primePressedButton: string; primeHoverButton: string; primePrimaryButton: string; softElectricBlue: string; bannerLightSecondary: string; bannerLightPrimary: string; bannerDarkSecondary: string; bannerDarkPrimary: string; bannerBlack: string; bannerWhite: string; softGray: string; softMallowPurple: string; softPurple: string; softPink: string; softRed: string; softPapaya: string; softYellow: string; softGreen: string; softTiffany: string; softSkyBlue: string; softNiceBlue: string; softBlue: string; gray: string; night: string; rainySky: string; fuchsiaDeep: string; fuchsia: string; violetDeep: string; violet: string; violetLight: string; orangeDeep: string; orange: string; orangeLight: string; yellow: string; tiffanyBlue: string; tiffanyDark: string; tiffanyDeep: string; tiffany: string; greenDeep: string; green: string; greenLight: string; blueDeep: string; blue: string; blueLight: string; }; specialInvert: { softElectricBlue: string; softGray: string; softMallowPurple: string; softPurple: string; softPink: string; softRed: string; softPapaya: string; softYellow: string; softGreen: string; softTiffany: string; softSkyBlue: string; softNiceBlue: string; softBlue: string; blueDark: string; gray: string; rainySky: string; fuchsiaDeep: string; fuchsia: string; violetDeep: string; violet: string; violetLight: string; orangeDeep: string; orange: string; orangeLight: string; yellow: string; tiffanyBlue: string; tiffanyDark: string; tiffanyDeep: string; tiffany: string; greenDeep: string; green: string; greenLight: string; blueDeep: string; blue: string; blueLight: string; }; background: { shadow: string; surfaceSuccess: string; surfaceWarn: string; surfaceDanger: string; inversion: string; cardHover: string; card: string; tertiaryHover: string; tertiary: string; header: string; celesteBlue: string; basic: string; page: string; secondary: string; primary: string; }; basic: { primaryLight: string; primary: string; disable: string; press: string; hover: string; tertiary: string; secondary: string; }; status: { pressDanger: string; hoverDanger: string; danger: string; pressSuccess: string; hoverSuccess: string; success: string; pressWarn: string; hoverWarn: string; warn: string; }; text: { staticBlack: string; staticWhite: string; inversion: string; tertiary: string; secondary: string; primary: string; }; } | { specialStatic: { primeBackground: string; primePressedButton: string; primeHoverButton: string; primePrimaryButton: string; softElectricBlue: string; bannerLightSecondary: string; bannerLightPrimary: string; bannerDarkSecondary: string; bannerDarkPrimary: string; bannerBlack: string; bannerWhite: string; softGray: string; softMallowPurple: string; softPurple: string; softPink: string; softRed: string; softPapaya: string; softYellow: string; softGreen: string; softTiffany: string; softSkyBlue: string; softNiceBlue: string; softBlue: string; gray: string; night: string; rainySky: string; fuchsiaDeep: string; fuchsia: string; violetDeep: string; violet: string; violetLight: string; orangeDeep: string; orange: string; orangeLight: string; tiffanyBlue: string; tiffanyDark: string; tiffany: string; greenDeep: string; green: string; greenLight: string; blueDeep: string; blue: string; blueLight: string; }; specialInvert: { softElectricBlue: string; softGray: string; softMallowPurple: string; softPurple: string; softPink: string; softRed: string; softPapaya: string; softYellow: string; softGreen: string; softTiffany: string; softSkyBlue: string; softNiceBlue: string; softBlue: string; blueDark: string; gray: string; rainySky: string; fuchsiaDeep: string; fuchsia: string; violetDeep: string; violet: string; violetLight: string; orangeDeep: string; orange: string; orangeLight: string; yellow: string; tiffanyBlue: string; tiffanyDark: string; tiffanyDeep: string; tiffany: string; greenDeep: string; green: string; greenLight: string; blueDeep: string; blue: string; blueLight: string; }; background: { shadow: string; header: string; surfaceSuccess: string; surfaceWarn: string; surfaceDanger: string; inversion: string; cardHover: string; card: string; tertiaryHover: string; tertiary: string; celesteBlue: string; basic: string; page: string; secondary: string; primary: string; }; status: { pressDanger: string; hoverDanger: string; danger: string; pressSuccess: string; hoverSuccess: string; success: string; pressWarn: string; hoverWarn: string; warn: string; }; text: { staticBlack: string; staticWhite: string; inversion: string; tertiary: string; secondary: string; primary: string; }; basic: { disable: string; press: string; hover: string; tertiary: string; secondary: string; primaryLight: string; primary: string; }; }; }
/**
   * Получение цветов из всех палитр в зависимости от преданного режима
   * */
getCurrentColorsByMode<M extends ThemeModes = ThemeModes>(mode: M): { omega: OmegaColors[M]; uikit: UikitColors[M]; }
/**
   * Установка цветового режима
   * */
setMode(mode: ThemeModes): void
/**
   * Сброс цветового режима на системный
   * */
resetModeToSystem(): void
/**
   * Является ли текущий режим системным
   * */
get isSystemMode(): boolean
private getSystemMode(): ThemeModes | undefined
/**
   * Подписка на измения режима и цветов (см. События). Возвращает функцию отписки
   * */
subscribe(fn: Observer<[ThemeServiceEvents]>): () => void
}
class DefaultTheme extends Theme<[IPalette<typeof omegaColors>, IPalette<typeof uikitColors>]> {
constructor(public colorPalettes: [IPalette<typeof omegaColors>, IPalette<typeof uikitColors>])
}
class Theme<P extends IPalette[] = IPalette[]> implements ITheme<P> {
constructor(public colorPalettes: P)
private $mode: "DARK" | "LIGHT"
private $currentClassName: string | undefined
isSystem: boolean
get mode(): "DARK" | "LIGHT"
private set mode(mode: any): void
setMode(mode: ThemeModes | undefined): void
}
interface IPalette<
  T extends Record<ThemeModes, Record<string, unknown>> = Record<ThemeModes, Record<string, unknown>>,
> {
  colors: T;
  classNames: { [K in ThemeModes]?: string | undefined } | undefined;
  getColorsByMode: GetColorsByMode<T>;

  getClassNameByMode(mode: ThemeModes): string | undefined;

  name: string;
}
type ThemeModes = keyof typeof THEME_MODES;
const THEME_MODES: { readonly DARK: "DARK"; readonly LIGHT: "LIGHT"; }
type GetColorsByMode<
  T extends { [K in ThemeModes]: Record<string, any> } = { [K in ThemeModes]: Record<string, any> },
> = <M extends ThemeModes>(mode: M) => T[M];
interface ITheme<P extends IPalette[] = IPalette[]> {
  mode: ThemeModes;
  isSystem: boolean;
  colorPalettes: P;
}
const omegaColors: { readonly DARK: any; readonly LIGHT: { primary4: any; primary8: any; primary12: any; primary16: any; primary24: any; primary32: any; primary40: any; primary60: any; primary70: any; primary_primary: any; primary_secondary: any; primary_tertiary: any; primaryInverted4: any; primaryInverted8: any; primaryInverted12: any; primaryInverted16: any; primaryInverted24: any; primaryInverted32: any; primaryInverted40: any; primaryInverted60: any; primaryInverted70: any; primaryInverted_primary: any; primaryInverted_secondary: any; primaryInverted_tertiary: any; constant4: any; constant8: any; constant12: any; constant16: any; constant24: any; constant32: any; constant40: any; constant60: any; constant70: any; constant80: any; constant90: any; constant_primary: any; constantInverted4: any; constantInverted8: any; constantInverted12: any; constantInverted16: any; constantInverted24: any; constantInverted32: any; constantInverted40: any; constantInverted60: any; constantInverted70: any; constantInverted_primary: any; constantInverted_secondary: any; constantInverted_tertiary: any; transparent_primary: any; brand4: any; brand8: any; brand12: any; brand16: any; brand24: any; brand32: any; brand40: any; brand_primary: any; brand_secondary: any; brand_tertiary: any; success4: any; success8: any; success12: any; success16: any; success24: any; success32: any; success40: any; success_primary: any; success_secondary: any; success_tertiary: any; info4: any; info8: any; info12: any; info16: any; info24: any; info32: any; info40: any; info_primary: any; info_secondary: any; info_tertiary: any; warning4: any; warning8: any; warning12: any; warning16: any; warning24: any; warning32: any; warning40: any; warning_primary: any; warning_secondary: any; warning_tertiary: any; critical4: any; critical8: any; critical12: any; critical16: any; critical24: any; critical32: any; critical40: any; critical_primary: any; critical_secondary: any; critical_tertiary: any; neutral4: any; neutral8: any; neutral12: any; neutral16: any; neutral24: any; neutral32: any; neutral40: any; neutral_primary: any; neutral_secondary: any; neutral_tertiary: any; text_primary: any; text_secondary: any; text_brand: any; text_success: any; text_info: any; text_warning: any; text_critical: any; text_neutral: any; text_constantPrimary: any; text_constantSecondary: any; icon_placeholder: any; icon_primary: any; icon_secondary: any; icon_brand: any; icon_success: any; icon_info: any; icon_warning: any; icon_critical: any; icon_neutral: any; icon_constantPrimary: any; icon_constantSecondary: any; elevation0_body: any; elevation0_borderNormal: any; elevation0_borderHover: any; elevation0_borderClick: any; elevation1_bodyNormal: any; elevation1_bodyHover: any; elevation1_bodyClick: any; elevation1_borderNormal: any; elevation1_borderHover: any; elevation1_borderClick: any; background0_primary: any; background0_secondary: any; background0_brand: any; background0_success: any; background0_info: any; background0_warning: any; background0_critical: any; background0_neutral: any; background1_primary: any; background1_secondary: any; background1_brand: any; background1_success: any; background1_info: any; background1_warning: any; background1_critical: any; background1_neutral: any; background2_primary: any; background2_secondary: any; background2_brand: any; background2_success: any; background2_info: any; background2_warning: any; background2_critical: any; background2_neutral: any; overlay_primary: any; informer_title: any; informer_text: any; informer_description: any; informer_closeIcon: any; informer_brand_body: any; informer_brand_border: any; informer_brand_icon: any; informer_success_body: any; informer_success_border: any; informer_success_icon: any; informer_info_body: any; informer_info_border: any; informer_info_icon: any; informer_warning_body: any; informer_warning_border: any; informer_warning_icon: any; informer_critical_body: any; informer_critical_border: any; informer_critical_icon: any; informer_neutral_body: any; informer_neutral_border: any; informer_neutral_icon: any; accordion_title: any; accordion_textValue: any; accordion_textDescription: any; accordion_textLabel: any; accordion_icon: any; link_primary_textNormal: any; link_primary_iconNormal: any; link_primary_textHover: any; link_primary_iconHover: any; link_primary_textClick: any; link_primary_iconClick: any; link_brand_textNormal: any; link_brand_textHover: any; link_brand_textClick: any; link_brand_iconNormal: any; link_brand_iconHover: any; link_brand_iconClick: any; link_success_textNormal: any; link_success_textHover: any; link_success_textClick: any; link_success_iconNormal: any; link_success_iconHover: any; link_success_iconClick: any; link_info_textNormal: any; link_info_textHover: any; link_info_textClick: any; link_info_iconNormal: any; link_info_iconHover: any; link_info_iconClick: any; link_warning_textNormal: any; link_warning_textHover: any; link_warning_textClick: any; link_warning_iconNormal: any; link_warning_iconHover: any; link_warning_iconClick: any; link_critical_textNormal: any; link_critical_textHover: any; link_critical_textClick: any; link_critical_iconNormal: any; link_critical_iconHover: any; link_critical_iconClick: any; link_neutral_textNormal: any; link_neutral_textHover: any; link_neutral_textClick: any; link_neutral_iconNormal: any; link_neutral_iconHover: any; link_neutral_iconClick: any; link_constant_textNormal: any; link_constant_textHover: any; link_constant_textClick: any; link_constant_iconNormal: any; link_constant_iconHover: any; link_constant_iconClick: any; badge_primary_body: any; badge_primary_icon: any; badge_primary_text: any; badge_brand_body: any; badge_brand_icon: any; badge_brand_text: any; badge_success_body: any; badge_success_icon: any; badge_success_text: any; badge_info_body: any; badge_info_icon: any; badge_info_text: any; badge_warning_body: any; badge_warning_icon: any; badge_warning_text: any; badge_critical_body: any; badge_critical_icon: any; badge_critical_text: any; badge_neutral_body: any; badge_neutral_icon: any; badge_neutral_text: any; bubble_text: any; bubble_bodyPrimary: any; bubble_bodyBrand: any; bubble_bodySuccess: any; bubble_bodyInfo: any; bubble_bodyWarning: any; bubble_bodyCritical: any; bubble_bodyNeutral: any; button_filled_primary_bodyNormal: any; button_filled_primary_bodyHover: any; button_filled_primary_bodyClick: any; button_filled_primary_text: any; button_filled_primary_icon: any; button_filled_constant_bodyNormal: any; button_filled_constant_bodyHover: any; button_filled_constant_bodyClick: any; button_filled_constant_text: any; button_filled_constant_icon: any; button_filled_brand_bodyNormal: any; button_filled_brand_bodyHover: any; button_filled_brand_bodyClick: any; button_filled_success_bodyNormal: any; button_filled_success_bodyHover: any; button_filled_success_bodyClick: any; button_filled_info_bodyNormal: any; button_filled_info_bodyHover: any; button_filled_info_bodyClick: any; button_filled_warning_bodyNormal: any; button_filled_warning_bodyHover: any; button_filled_warning_bodyClick: any; button_filled_critical_bodyNormal: any; button_filled_critical_bodyHover: any; button_filled_critical_bodyClick: any; button_filled_neutral_bodyNormal: any; button_filled_neutral_bodyHover: any; button_filled_neutral_bodyClick: any; button_filled_text: any; button_filled_icon: any; button_outlined_body: any; button_outlined_brand_borderNormal: any; button_outlined_brand_borderHover: any; button_outlined_brand_borderClick: any; button_outlined_brand_text: any; button_outlined_brand_icon: any; button_outlined_success_borderNormal: any; button_outlined_success_borderHover: any; button_outlined_success_borderClick: any; button_outlined_success_text: any; button_outlined_success_icon: any; button_outlined_info_borderNormal: any; button_outlined_info_borderHover: any; button_outlined_info_borderClick: any; button_outlined_info_text: any; button_outlined_info_icon: any; button_outlined_warning_borderNormal: any; button_outlined_warning_borderHover: any; button_outlined_warning_borderClick: any; button_outlined_warning_text: any; button_outlined_warning_icon: any; button_outlined_critical_borderNormal: any; button_outlined_critical_borderHover: any; button_outlined_critical_borderClick: any; button_outlined_critical_text: any; button_outlined_critical_icon: any; button_outlined_neutral_borderNormal: any; button_outlined_neutral_borderHover: any; button_outlined_neutral_borderClick: any; button_outlined_neutral_text: any; button_outlined_neutral_icon: any; button_transparent_bodyNormal: any; button_transparent_brand_bodyHover: any; button_transparent_brand_bodyClick: any; button_transparent_brand_text: any; button_transparent_brand_icon: any; button_transparent_success_bodyHover: any; button_transparent_success_bodyClick: any; button_transparent_success_text: any; button_transparent_success_icon: any; button_transparent_info_bodyHover: any; button_transparent_info_bodyClick: any; button_transparent_info_text: any; button_transparent_info_icon: any; button_transparent_warning_bodyHover: any; button_transparent_warning_bodyClick: any; button_transparent_warning_text: any; button_transparent_warning_icon: any; button_transparent_critical_bodyHover: any; button_transparent_critical_bodyClick: any; button_transparent_critical_text: any; button_transparent_critical_icon: any; button_transparent_neutral_bodyHover: any; button_transparent_neutral_bodyClick: any; button_transparent_neutral_text: any; button_transparent_neutral_icon: any; button_transparent_primary_bodyHover: any; button_transparent_primary_bodyClick: any; button_transparent_primary_text: any; button_transparent_primary_icon: any; button_tonned_brand_bodyNormal: any; button_tonned_brand_bodyHover: any; button_tonned_brand_bodyClick: any; button_tonned_brand_text: any; button_tonned_brand_icon: any; button_tonned_success_bodyNormal: any; button_tonned_success_bodyHover: any; button_tonned_success_bodyClick: any; button_tonned_success_text: any; button_tonned_success_icon: any; button_tonned_info_bodyNormal: any; button_tonned_info_bodyHover: any; button_tonned_info_bodyClick: any; button_tonned_info_text: any; button_tonned_info_icon: any; button_tonned_warning_bodyNormal: any; button_tonned_warning_bodyHover: any; button_tonned_warning_bodyClick: any; button_tonned_warning_text: any; button_tonned_warning_icon: any; button_tonned_critical_bodyNormal: any; button_tonned_critical_bodyHover: any; button_tonned_critical_bodyClick: any; button_tonned_critical_text: any; button_tonned_critical_icon: any; button_tonned_neutral_bodyNormal: any; button_tonned_neutral_bodyHover: any; button_tonned_neutral_bodyClick: any; button_tonned_neutral_text: any; button_tonned_neutral_icon: any; button_tonned_primary_bodyNormal: any; button_tonned_primary_bodyHover: any; button_tonned_primary_bodyClick: any; button_tonned_primary_text: any; button_tonned_primary_icon: any; button_text_primary_textNormal: any; button_text_primary_iconNormal: any; button_text_primary_textHover: any; button_text_primary_iconHover: any; button_text_primary_textClick: any; button_text_primary_iconClick: any; button_text_brand_textNormal: any; button_text_brand_textHover: any; button_text_brand_textClick: any; button_text_brand_iconNormal: any; button_text_brand_iconHover: any; button_text_brand_iconClick: any; button_text_success_textNormal: any; button_text_success_textHover: any; button_text_success_textClick: any; button_text_success_iconNormal: any; button_text_success_iconHover: any; button_text_success_iconClick: any; button_text_info_textNormal: any; button_text_info_textHover: any; button_text_info_textClick: any; button_text_info_iconNormal: any; button_text_info_iconHover: any; button_text_info_iconClick: any; button_text_warning_textNormal: any; button_text_warning_textHover: any; button_text_warning_textClick: any; button_text_warning_iconNormal: any; button_text_warning_iconHover: any; button_text_warning_iconClick: any; button_text_critical_textNormal: any; button_text_critical_textHover: any; button_text_critical_textClick: any; button_text_critical_iconNormal: any; button_text_critical_iconHover: any; button_text_critical_iconClick: any; button_text_neutral_textNormal: any; button_text_neutral_textHover: any; button_text_neutral_textClick: any; button_text_neutral_iconNormal: any; button_text_neutral_iconHover: any; button_text_neutral_iconClick: any; button_text_constant_textNormal: any; button_text_constant_textHover: any; button_text_constant_textClick: any; button_text_constant_iconNormal: any; button_text_constant_iconHover: any; button_text_constant_iconClick: any; divider_thin: any; divider_fat: any; input_body: any; input_bodyDisabled: any; input_borderNormal: any; input_borderHover: any; input_borderClick: any; input_borderActive: any; input_borderFilled: any; input_borderWarning: any; input_borderDisabled: any; input_borderReadOnly: any; input_textPlaceholder: any; input_textValue: any; input_textValueDisabled: any; input_textAdditional: any; input_textDescription: any; input_icon: any; input_iconDisabled: any; tab_counterBodyNormal: any; tab_counterText: any; tab_indicator: any; tab_off_text: any; tab_off_icon: any; tab_off_bodyNormal: any; tab_off_bodyHover: any; tab_off_bodyClick: any; tab_on_icon: any; tab_on_text: any; tab_on_bodyNormal: any; tab_on_bodyHover: any; tab_on_bodyClick: any; textField_textPlaceholder: any; textField_textLabel: any; textField_textDescription: any; textField_textOptional: any; textField_textWarning: any; toast_body: any; toast_title: any; toast_text: any; toast_description: any; toast_closeIcon: any; toast_brand_body: any; toast_brand_border: any; toast_brand_icon: any; toast_success_body: any; toast_success_border: any; toast_success_icon: any; toast_info_body: any; toast_info_border: any; toast_info_icon: any; toast_warning_body: any; toast_warning_border: any; toast_warning_icon: any; toast_critical_body: any; toast_critical_border: any; toast_critical_icon: any; toast_neutral_body: any; toast_neutral_border: any; toast_neutral_icon: any; steps_active_bodyNormal: any; steps_active_bodyHover: any; steps_active_bodyClick: any; steps_inactive_bodyNormal: any; steps_inactive_bodyHover: any; steps_inactive_bodyClick: any; suggest_off_text: any; suggest_off_icon: any; suggest_off_bodyNormal: any; suggest_off_bodyHover: any; suggest_off_bodyClick: any; suggest_off_borderNormal: any; suggest_off_borderHover: any; suggest_off_borderClick: any; suggest_on_text: any; suggest_on_icon: any; suggest_on_bodyNormal: any; suggest_on_bodyHover: any; suggest_on_bodyClick: any; suggest_on_borderNormal: any; suggest_on_borderHover: any; suggest_on_borderClick: any; userChoice_toggle: any; userChoice_toggleDisabled: any; userChoice_textValue: any; userChoice_textDescription: any; userChoice_textWarning: any; userChoice_textLabel: any; userChoice_off_body: any; userChoice_off_bodyNormal: any; userChoice_off_bodyHover: any; userChoice_off_bodyClick: any; userChoice_off_bodyDisabled: any; userChoice_off_bodyWarning: any; userChoice_off_borderNormal: any; userChoice_off_borderHover: any; userChoice_off_borderClick: any; userChoice_off_borderDisabled: any; userChoice_on_bodyNormal: any; userChoice_on_bodyHover: any; userChoice_on_bodyClick: any; userChoice_on_bodyDisabled: any; userChoice_on_bodyWarning: any; chips_filled_off_text: any; chips_filled_off_textDisabled: any; chips_filled_off_iconPrimary: any; chips_filled_off_iconSecondary: any; chips_filled_off_bodyNormal: any; chips_filled_off_bodyHover: any; chips_filled_off_bodyClick: any; chips_filled_off_bodyDisabled: any; chips_filled_on_text: any; chips_filled_on_textDisabled: any; chips_filled_on_iconPrimary: any; chips_filled_on_iconSecondary: any; chips_filled_on_bodyNormal: any; chips_filled_on_bodyHover: any; chips_filled_on_bodyClick: any; chips_filled_on_bodyDisabled: any; chips_outlined_off_text: any; chips_outlined_off_textDisabled: any; chips_outlined_off_iconPrimary: any; chips_outlined_off_iconSecondary: any; chips_outlined_off_bodyNormal: any; chips_outlined_off_bodyHover: any; chips_outlined_off_bodyClick: any; chips_outlined_off_bodyDisabled: any; chips_outlined_off_border: any; chips_outlined_on_text: any; chips_outlined_on_textDisabled: any; chips_outlined_on_iconPrimary: any; chips_outlined_on_iconSecondary: any; chips_outlined_on_bodyNormal: any; chips_outlined_on_bodyHover: any; chips_outlined_on_bodyClick: any; chips_outlined_on_bodyDisabled: any; chips_outlined_on_border: any; hint_body: any; hint_ground: any; hint_title: any; hint_description: any; hint_icon: any; tooltip_body: any; tooltip_text: any; venusOrange0: any; venusOrange50: any; venusOrange100: any; venusOrange200: any; venusOrange300: any; venusOrange400: any; venusOrange500: any; venusOrange600: any; venusOrange700: any; venusOrange800: any; venusOrange900: any; venusOrange950: any; venusOrange1000: any; andromedanLime0: any; andromedanLime50: any; andromedanLime100: any; andromedanLime200: any; andromedanLime300: any; andromedanLime400: any; andromedanLime500: any; andromedanLime600: any; andromedanLime700: any; andromedanLime800: any; andromedanLime900: any; andromedanLime950: any; andromedanLime1000: any; earthyTeal0: any; earthyTeal50: any; earthyTeal100: any; earthyTeal200: any; earthyTeal300: any; earthyTeal400: any; earthyTeal500: any; earthyTeal600: any; earthyTeal700: any; earthyTeal800: any; earthyTeal900: any; earthyTeal950: any; earthyTeal1000: any; uranianAqua0: any; uranianAqua50: any; uranianAqua100: any; uranianAqua200: any; uranianAqua300: any; uranianAqua400: any; uranianAqua500: any; uranianAqua600: any; uranianAqua700: any; uranianAqua800: any; uranianAqua900: any; uranianAqua950: any; uranianAqua1000: any; omegaBlue0: any; omegaBlue50: any; omegaBlue100: any; omegaBlue200: any; omegaBlue300: any; omegaBlue400: any; omegaBlue500: any; omegaBlue600: any; omegaBlue700: any; omegaBlue800: any; omegaBlue900: any; omegaBlue950: any; omegaBlue1000: any; galaxyPurple0: any; galaxyPurple50: any; galaxyPurple100: any; galaxyPurple200: any; galaxyPurple300: any; galaxyPurple400: any; galaxyPurple500: any; galaxyPurple600: any; galaxyPurple700: any; galaxyPurple800: any; galaxyPurple900: any; galaxyPurple950: any; galaxyPurple1000: any; martianRed0: any; martianRed50: any; martianRed100: any; martianRed200: any; martianRed300: any; martianRed400: any; martianRed500: any; martianRed600: any; martianRed700: any; martianRed800: any; martianRed900: any; martianRed950: any; martianRed1000: any; moonGray0: any; moonGray50: any; moonGray100: any; moonGray200: any; moonGray300: any; moonGray400: any; moonGray500: any; moonGray600: any; moonGray700: any; moonGray800: any; moonGray900: any; moonGray950: any; moonGray1000: any; titanGray0: any; titanGray50: any; titanGray100: any; titanGray200: any; titanGray300: any; titanGray400: any; titanGray500: any; titanGray600: any; titanGray700: any; titanGray800: any; titanGray900: any; titanGray950: any; titanGray1000: any; rheaGray0: any; rheaGray50: any; rheaGray100: any; rheaGray200: any; rheaGray300: any; rheaGray400: any; rheaGray500: any; rheaGray600: any; rheaGray700: any; rheaGray800: any; rheaGray900: any; rheaGray950: any; rheaGray1000: any; spaceGraphite0: any; spaceGraphite100: any; spaceGraphite200: any; spaceGraphite300: any; spaceGraphite400: any; spaceGraphite500: any; spaceGraphite600: any; spaceGraphite700: any; spaceGraphite800: any; spaceGraphite900: any; black: any; white: any; }; }
const uikitColors: { readonly DARK: { specialStatic: { primeBackground: string; primePressedButton: string; primeHoverButton: string; primePrimaryButton: string; softElectricBlue: string; bannerLightSecondary: string; bannerLightPrimary: string; bannerDarkSecondary: string; bannerDarkPrimary: string; bannerBlack: string; bannerWhite: string; softGray: string; softMallowPurple: string; softPurple: string; softPink: string; softRed: string; softPapaya: string; softYellow: string; softGreen: string; softTiffany: string; softSkyBlue: string; softNiceBlue: string; softBlue: string; gray: string; night: string; rainySky: string; fuchsiaDeep: string; fuchsia: string; violetDeep: string; violet: string; violetLight: string; orangeDeep: string; orange: string; orangeLight: string; yellow: string; tiffanyBlue: string; tiffanyDark: string; tiffanyDeep: string; tiffany: string; greenDeep: string; green: string; greenLight: string; blueDeep: string; blue: string; blueLight: string; }; specialInvert: { softElectricBlue: string; softGray: string; softMallowPurple: string; softPurple: string; softPink: string; softRed: string; softPapaya: string; softYellow: string; softGreen: string; softTiffany: string; softSkyBlue: string; softNiceBlue: string; softBlue: string; blueDark: string; gray: string; rainySky: string; fuchsiaDeep: string; fuchsia: string; violetDeep: string; violet: string; violetLight: string; orangeDeep: string; orange: string; orangeLight: string; yellow: string; tiffanyBlue: string; tiffanyDark: string; tiffanyDeep: string; tiffany: string; greenDeep: string; green: string; greenLight: string; blueDeep: string; blue: string; blueLight: string; }; background: { shadow: string; surfaceSuccess: string; surfaceWarn: string; surfaceDanger: string; inversion: string; cardHover: string; card: string; tertiaryHover: string; tertiary: string; header: string; celesteBlue: string; basic: string; page: string; secondary: string; primary: string; }; basic: { primaryLight: string; primary: string; disable: string; press: string; hover: string; tertiary: string; secondary: string; }; status: { pressDanger: string; hoverDanger: string; danger: string; pressSuccess: string; hoverSuccess: string; success: string; pressWarn: string; hoverWarn: string; warn: string; }; text: { staticBlack: string; staticWhite: string; inversion: string; tertiary: string; secondary: string; primary: string; }; }; readonly LIGHT: { specialStatic: { primeBackground: string; primePressedButton: string; primeHoverButton: string; primePrimaryButton: string; softElectricBlue: string; bannerLightSecondary: string; bannerLightPrimary: string; bannerDarkSecondary: string; bannerDarkPrimary: string; bannerBlack: string; bannerWhite: string; softGray: string; softMallowPurple: string; softPurple: string; softPink: string; softRed: string; softPapaya: string; softYellow: string; softGreen: string; softTiffany: string; softSkyBlue: string; softNiceBlue: string; softBlue: string; gray: string; night: string; rainySky: string; fuchsiaDeep: string; fuchsia: string; violetDeep: string; violet: string; violetLight: string; orangeDeep: string; orange: string; orangeLight: string; tiffanyBlue: string; tiffanyDark: string; tiffany: string; greenDeep: string; green: string; greenLight: string; blueDeep: string; blue: string; blueLight: string; }; specialInvert: { softElectricBlue: string; softGray: string; softMallowPurple: string; softPurple: string; softPink: string; softRed: string; softPapaya: string; softYellow: string; softGreen: string; softTiffany: string; softSkyBlue: string; softNiceBlue: string; softBlue: string; blueDark: string; gray: string; rainySky: string; fuchsiaDeep: string; fuchsia: string; violetDeep: string; violet: string; violetLight: string; orangeDeep: string; orange: string; orangeLight: string; yellow: string; tiffanyBlue: string; tiffanyDark: string; tiffanyDeep: string; tiffany: string; greenDeep: string; green: string; greenLight: string; blueDeep: string; blue: string; blueLight: string; }; background: { shadow: string; header: string; surfaceSuccess: string; surfaceWarn: string; surfaceDanger: string; inversion: string; cardHover: string; card: string; tertiaryHover: string; tertiary: string; celesteBlue: string; basic: string; page: string; secondary: string; primary: string; }; status: { pressDanger: string; hoverDanger: string; danger: string; pressSuccess: string; hoverSuccess: string; success: string; pressWarn: string; hoverWarn: string; warn: string; }; text: { staticBlack: string; staticWhite: string; inversion: string; tertiary: string; secondary: string; primary: string; }; basic: { disable: string; press: string; hover: string; tertiary: string; secondary: string; primaryLight: string; primary: string; }; }; }
type OmegaColors = typeof omegaColors;
type UikitColors = typeof uikitColors;
type ThemeServiceEvents =
  | {
      type: 'updateColors';
      payload: UikitColors['DARK'] | UikitColors['LIGHT'];
    }
  | {
      type: 'updateMode';
      payload: ThemeModes;
    };
class FingerprintOld {
constructor()
private static instance: FingerprintOld
private fingerprint: Fingerprint | FLFingerprint
static getInstance(): FingerprintOld
 getDeviceFingerprint(): Promise<string>
 getFullFingerprint(props?: { [key: string]: any }): Promise<string>
 getShortFingerprint(props?: { [key: string]: any }): Promise<string>
 startBackgroundCollect(): Promise<void>
}
class Fingerprint {
constructor(private config: Config)
/**
   * Истанс класса
   * @type {Fingerprint}
   * @private
   */
private static instance: Fingerprint
/**
   * Кэш для храниения фингерпринта и его времени создания
   * @type {Cache_1}
   * @private
   */
private cache: Cache_1
/**
   * Признак того, что инстанс проинициализирован
   * @type {Promise<boolean>}
   * @private
   */
private isInitiated: boolean | Promise<boolean>
/**
   * Переменная позволяет определить происходит ли сейчас обновление фингерпринта
   * @type {Promise<null> | null}
   * @private
   */
private isRefreshing: Promise<null> | null
/**
   * Функция для проверки валидности конфига, переданного при создании инстанса класса
   * @param {Config} config
   * @returns {boolean}
   */
static isValidConfig(config: Config): false | true
/**
   * Статичный метод, позволяющий получить инстанс Fingerprint
   * Принимает в себя необязательный параметр конфига, необходимый лишь при первичном запросе(создании) инстанса
   * Переданный конфиг проверяется на валидность
   * @return {Fingerprint}
   */
static getInstance(): Fingerprint
static getInstance(config: Config): Fingerprint
static getInstance(config?: Config): Fingerprint
/**
   * Метод для проверки необходимости запроса нативного мобильного фингепринта через WebView
   * @returns {boolean}
   * @private
   */
private isWebView(): boolean | "" | null
/**
   * Метод для загрузки скрипта библиотеки фингерпринта
   * @returns {Promise<boolean>}
   * @private
   */
private loadScript(): Promise<boolean>
/**
   * Метод для получения web фингерпринта из библиотеки, дополнительных параметров и трекера
   * @returns {Promise<string>} - результатом является строка в base64
   * @private
   */
private getWebFingerprint(): string
/**
   * Метод для сбоора дополнительных параметров фингерпринта
   * @returns {{osCpu: {duration: string, count: string, value: string}}}
   * @private
   */
private getWebAdditionalOptions(): { osCpu: { value: string; count: string; duration: string; }; }
/**
   * Метод для запроса нативного мобильного фингерпринта через postmessage
   * @returns {Promise<string>}
   * @private
   */
private getWebViewFingerprint(): Promise<string>
 get(): Promise<string>
}
type Cache_1 = {
  web: {
    timestamp: number;
    fp: string;
  };
  webView: {
    timestamp: number;
    fp: string;
  };
};
type Config = {
  /**
   * Настройки для скрипта sdk-web.min.js
   */
  fingerprintOptions: FingerprintOptions;
  /**
   * Инстанс WebViewAdapter
   */
  webViewService: WebViewAdapter;
  /**
   * Инстанс Tracker
   */
  tracker: Tracker;
};
type FingerprintOptions = {
  /**
   * возвращает JSON в отформатированном виде
   */
  debug?: boolean;
  /**
   * эта опция предназначена для включения/выключения параметров из результирующего JSON
   */
  excludes?: {
    [key: string]: boolean;
  };
  /**
   * настройка timeout для определения локального адреса пользователя
   */
  intip?: { timeout: number };
  /**
   * настройка timeout для определения fingerprint audio на устройстве пользователя
   */
  audio?: { timeout: number };
  /**
   * настройки для пинга по протоколу http/https
   */
  ping?: {
    timeout: number;
    sources: string[];
  };
  /**
   * настройки для пинга по протоколу WebSocket (RDP detection)
   */
  wsPing?: {
    timeout: number;
    sources: string[];
  };
};
class Tracker {
constructor(private coreSettings: CoreSettingsService)
/**
   * Инстанс класса
   * @type {Tracker}
   * @private
   */
private static instance: Tracker
/**
   * Массив с ошибками, возникшими при формировании трекера
   * @type {Array<string>}
   * @private
   */
private errors: string[]
/**
   * Кэш, чтобы вычислять трек id один раз за сессию
   * @type {TrackResult}
   * @private
   */
private cache: TrackResult
/**
   * Статичный метод, позволяющий получить инстанс Tracker
   * @returns {Tracker}
   */
static getInstance(coreSettings: CoreSettingsService): Tracker
private getBaseTracker(): Promise<TrackResult>
private getFLFTracker(): Promise<TrackResult>
/**
   * Метод для плучения трекера и массива возникших ошибок
   * @returns {Promise<TrackResult>}
   */
 get(): Promise<TrackResult>
/**
   * Метод для поиска id в хранилищах
   * @returns {Promise<Partial<{CacheApi: string | null | undefined, IndexDB: string | null | undefined, Cookie: string | null | undefined, ZombieCookie: string | null | undefined, LocalStorage: string | null | undefined, SessionStorage: string | null | undefined, CacheBrowser: string | null | undefined, HistoryApi: string | null | undefined}>>}
   * @private
   */
private getSavedIds(): Partial<{ LocalStorage: string | null | undefined; SessionStorage: string | null | undefined; HistoryApi: string | null | undefined; IndexDb: string | null | undefined; CacheApi: string | null | undefined; CacheBrowser: string | null | undefined; Cookie: string | null | undefined; ZombieCookie: string | null | undefined; }>
/**
   * Метод для сохранения id в хранилищах
   * @param {string} id
   * @returns {Promise<void>}
   * @private
   */
private saveToStorages(id: string): Promise<void>
private getFromLocalStorage(): string | null | undefined
private setToLocalStorage(id: string): void
private getFromSessionStorage(): string | null | undefined
private setToSessionStorage(id: string): void
private openIndexedDB(): Promise<IDBDatabase>
private getFromIndexedDB(): Promise<string | undefined>
private setToIndexedDB(id: string): Promise<void>
private getFromCacheApi(): Promise<string | undefined>
private setToCacheApi(id: string): Promise<void>
/**
   * Функция для генерации уникального идентификатора пользователя
   * @return {string}
   */
private generateId(): string
}
type TrackResult = {
  track: Track;
  errors: Array<string>;
};
type Track = {
  value: string;
  additionalTracks?: AdditionalTracks;
};
type AdditionalTracks = {
  [key in TrackNames]: string | null;
};
type TrackNames = (typeof tracks)[TrackKey];
const tracks: { readonly localStorage: "LocalStorage"; readonly sessionStorage: "SessionStorage"; readonly historyApi: "HistoryApi"; readonly indexDb: "IndexDb"; readonly cacheApi: "CacheApi"; readonly cacheBrowser: "CacheBrowser"; readonly cookie: "Cookie"; readonly zombieCookie: "ZombieCookie"; }
class FLFingerprint {
constructor(private config: Config_1)
private static instance: FLFingerprint
private isInitiated: Promise<boolean>
private cache: FLFingerprintCache
private isRefreshing: { 0: Promise<null> | null; 1: Promise<null> | null; }
private isSapphire: boolean
private isHybrid: boolean
static getInstance(config?: Config_1): FLFingerprint
private loadScript(): Promise<boolean>
private checkIsHybrid(): boolean
private isWebView(): boolean
private getLibFingerprint(type: FLF_TYPE): Promise<LibFingerprint>
private getWebAdditionalOptions(): { osCpu: { value: string; count: string; duration: string; }; } | { osCpu?: undefined; }
private getTracker(): Promise<{ track: Track; } | { track?: undefined; }>
private encodeFp(fp: FingerprintObject): string
private getFromCache(type: FLF_TYPE): string | undefined
private requestWebFingerprint(type: FLF_TYPE): Promise<string>
private getWebFingerprint(type: FLF_TYPE, isBackground?: any): Promise<string>
private requestHybridFingerprint(type: FLF_TYPE): Promise<string>
private requestSapphireFingerprint(type: FLF_TYPE): Promise<string>
private getWebViewFingerprint(type: FLF_TYPE, isBackground?: any): Promise<string>
 startCollect(): Promise<void>
private startBackgroundRefreshing(): undefined
 getFullFingerprint(isBackground?: any): Promise<string>
 getShortFingerprint(isBackground?: any): Promise<string>
}
type FLFingerprintCache = {
  [key in FLF_TYPE]: string | null;
};
enum FLF_TYPE {
  FULL,
  SHORT,
}
type Config_1 = {
  coreSettings: CoreSettingsService;
  webViewService: WebViewAdapter;
  tracker: Tracker;
};
type FingerprintObject = {
  track?: Track;
  osCpu?: { value: string; count: string; duration: string };
} & LibFingerprint;
type LibFingerprint = { [key: string]: any };
class TechMetricsService {
constructor()
private static instance: TechMetricsService
/**
   * Массив метрик, ожидающих отправки на бэк
   * @type {Stack_1}
   * @private
   */
private stack: Stack_1
/**
   * Массив имен уже отправленных метрик
   * @type {Array<Metric["name"]>}
   * @private
   */
private sentMetricsNamesArray: string[]
/**
   * Тег платформы, домешивается к любой отправляемой метрике автоматически
   * @type {PlatformTag}
   * @private
   */
private platformTag: PlatformTag
private observable: IObservable<[TechMetricsEvent]>
private config: Config_2
private mode: WorkMode
/**
   * Счетчик количества неудачных запросов к бэкенду (максимальное число перезапросов)
   * @type {number}
   * @private
   */
private sendRetryCout: number
private idleCallbackId: number
private unsubscribe: () => void
/**
   * Публичное поле, позволяющее проверить инициализированн ли инстанс
   * @type {boolean}
   */
isInitiated: boolean
/**
   * Статичный метод, позволяющий получить инстанс TechMetricsService
   * @returns {TechMetricsService}
   */
static getInstance(): TechMetricsService
/**
   * Возвращает текущий режим работы
   * @returns {WorkMode}
   */
get currentMode(): WorkMode
/**
   * Метод инициализации инстанса сервиса. Осуществляет проверку переданного конфига. Препятствует повторной инициализации
   * @param {Config_2} config - в случае передачи невалидного конфига будет выброшена ошибка.
   */
 init(config: Config_2): undefined
/**
   * Метод для изменения режима работы
   * @param {WorkMode} mode - режим работы
   */
 changeWorkMode(mode: WorkMode): void
/**
   * Валидация переданного при инициализации конфига
   * @param {Config_2} config
   * @returns {false | 0 | boolean}
   * @private
   */
private isValidConfig(config: Config_2): boolean | 0
/**
   * Метод для добавления метрики в стек, отправка осуществляется автоматически в режиме active.
   * Отправка может осуществляться с задержкой.
   * @param {Metric} metrics - метрика или массив метрик
   */
private add(metrics: Metric): void
private add(metrics: Array<Metric>): void
private add(metrics: Metric | Array<Metric>): void
/**
   * Метод для отправки собранных метрик на сервер. Отправка осуществляется во время простоя браузера.
   * Если передан параметр force = true, то отправка осуществляется немедленно, без requestIdleCallback.
   * В случае неудачной отпрвки метрики не удаляются из стека.
   * Метод модифицирует sendRetryCout - максимальное число перезапросов при ошибке
   * @param {boolean} force
   * @private
   */
private send(force?: any): undefined
/**
   * Метод для определения тега платформы
   * @returns {Value | "Web_Mobile_iOS" | "Web_Mobile_Android" | "Web_Desktop" | "Hybrid_iOS" | "Hybrid_Android" | "Luna_Android"}
   * @private
   */
private getPlatformTag(): "Luna_iOS" | "Luna_Android" | "Hybrid_iOS" | "Hybrid_Android" | "PWA_Android" | "PWA_iOS" | "Web_Mobile_Android" | "Web_Mobile_iOS" | "Web_Desktop"
/**
   * Метод для установки начальной метки для вычисления дельты. Только для метрик типа TimerMetric
   * @param {MarkId} id - уникальный идентификатор метки, строка вида рис_субо_название/описание, например 1488_webcore1_load_main_page
   */
 markStart(id: MarkId): void
/**
   * Метод для установки конечной метки для вычисления дельты и отправки метрики;
   * @param {Omit<TimerMetric, "value">} metric - объект с параметрами технической метрики,
   * для вычисления дельты TimerMetric значение value передавать не нужно, разница между конечной и стартовой метрикой будет рассчитана автоматически по id
   * @param {MarkId} id - идентификатор метки (должен совпадать с id стартовой метки, если не передан startId)
   * @param {MarkId} startId - необязательный параметр, позволяет вручную указать id стартовой метрики
   */
 markEnd(metric: Omit<TimerMetric, 'value'>, id: MarkId, startId?: MarkId): void
/**
   * Отправка метрики, не требующая вычисления дельты
   * @param {Metric} metric - метрика для отправки
   */
 mark(metric: Metric): void
}
type Metric = TimerMetric | GaugeMetric | OtherMetric;
type TimerMetric = {
  type: typeof METRIC_TYPE.TIMER;
  value: number;
} & BasicMetric;
const METRIC_TYPE: { readonly TIMER: "TIMER"; readonly GAUGE: "GAUGE"; readonly OTHER: "OTHER"; }
type BasicMetric = {
  name: string;
  tags?: Record<string, string>;
};
type GaugeMetric = {
  type: typeof METRIC_TYPE.GAUGE;
  value: number;
} & BasicMetric;
type OtherMetric = {
  type: typeof METRIC_TYPE.OTHER;
  value: { [key: string]: number };
} & BasicMetric;
type Stack_1 = Array<Metric>;
type PlatformTag = (typeof PLATFORM_TAG)[keyof typeof PLATFORM_TAG];
const PLATFORM_TAG: { readonly LUNA_ANDROID: "Luna_Android"; readonly LUNA_IOS: "Luna_iOS"; readonly HYBRID_ANDROID: "Hybrid_Android"; readonly HYBRID_IOS: "Hybrid_iOS"; readonly PWA_ANDROID: "PWA_Android"; readonly PWA_IOS: "PWA_iOS"; readonly WEB_MOBILE_IOS: "Web_Mobile_iOS"; readonly WEB_MOBILE_ANDROID: "Web_Mobile_Android"; readonly WEB_DESKTOP: "Web_Desktop"; }
type Config_2 = {
  httpClient: HttpClient;
  idleTimeout?: number;
  sendDelay?: number;
};
type WorkMode = (typeof WORK_MODE)[keyof typeof WORK_MODE];
/**
 * `silent` - режим работы "в фоне", то есть метрики добвляются в стек для хранения, но не отправляются на сервер.
 * Инициализация инстанса сервиса производится именно в `silent` режиме.
 *
 * `active`- режим работы при котором метрики агрегируются и отправляются на сервер через `n` секунд (по умолчанию `n = 15`)
 * после добавления новой метрики в момент простоя браузера (если поддерживается). При переключении на режим ` active ` производится первоначальная
 * форсированная отправка накопленных метрик без дополнительных задержек.
 *
 * `off` - режим в которым не производится сбор и отправка метрик. При переключении в данный режим производятся все
 * необходимые приготовления для остановки работы сервиса (`cancelIdleCallback`, `clearTimeout` и тд)
 * @type {{silent: "silent", active: "active", off: "off"}}
 */
const WORK_MODE: { readonly SILENT: "silent"; readonly ACTIVE: "active"; readonly OFF: "off"; }
type MarkId = `${Ris}${Separator}${Subo}${Separator}${MarkName}`;
type Ris = number;
type Separator = '_';
type Subo = string;
type MarkName = string;
const NavBarService: NavBarServiceConstructor
type NavBarServiceConstructor = {
  new (state?: Partial<NavBarStateType>): INavBarService<NavBarStateType, WritableNavBarStateType> & NavBarStateType;
};
class FallbacksService {
constructor(private importMF: MFLoader['importMF'])
private fallbacksMap: any
 load(): Promise<void>
getFallback(key: FallbackKeys, usesDefaultFallback?: any): React.JSX.Element | null | any
getErrorBoundary(mfName: string, key?: ErrorBoundaryKeys): ErrorBoundaryConfigMap
}
type FallbacksMap = typeof import('mf_1488_fallbacks/fallbacksMap');
class NativeSettingsService {
constructor(private config: Config_3)
private static instance: NativeSettingsService
private _features: AppFeatures
static getInstance(config: Config_3): NativeSettingsService
private isValidVersion(): false | boolean
 request(): undefined
get features(): AppFeatures
}
type AppFeatures = {
  [key: string]: Record<string, boolean> | boolean;
};
type Config_3 = {
  coreSettings: CoreSettingsService;
  webViewService: WebViewAdapter;
};
class SSEConnector {
constructor(private readonly authService: AuthService)
private retryCount: number
private reconnectTimeoutId: number
private isReconnecting: boolean
private isConnected: boolean
private backendUrl: string
private eventSource: XHREventSource
private get connectionEstablished(): boolean
protected reconnect(): void
private openListener: () => void
private messageListener: (event: Event) => void
private errorListener: (event: Event) => void
connect(options: { token: string; url: string }): undefined
dispose(): void
}
class XHREventSource extends EventTarget implements Omit<EventSource, 'removeEventListener'> {
constructor(url: string, private config?: IXHRSSEConfig)
readonly CLOSED: 2
readonly CONNECTING: 0
readonly OPEN: 1
readonly withCredentials: boolean
private readyStateInternal: number
readonly url: string
get readyState(): number
private lastEventId: string
private reconnectionTime: number
private responseTextCursor: number
private eventTypeBuffer: string
private idBuffer: string
private dataBuffer: string
private canReconnect: boolean
onerror: (this: EventSource, ev: Event) => void
onmessage: (this: EventSource, ev: MessageEvent<any>) => void
onopen: (this: EventSource, ev: Event) => void
private xhr: XMLHttpRequest | undefined
addEventListener<K extends keyof EventSourceEventMap>(type: K, listener: (this: EventSource, ev: EventSourceEventMap[K]) => any, options?: boolean | AddEventListenerOptions): void
private announceConnection(): void
private connect(url?: string): void
private processXHRStatus(xhr: XMLHttpRequest): void
private handleRedirection(xhr: XMLHttpRequest): void
private setHeaders(xhr: XMLHttpRequest): void
private dispatchMessageEvent(origin?: string): undefined
private handleConnection(xhr: XMLHttpRequest): void
private failConnection(xhr: XMLHttpRequest, isSilent?: any): void
private interpretStream(xhr: XMLHttpRequest): undefined
private fieldProcessingMap: Record<SSEFields, (payload: string) => void>
private reestablishConnection(): undefined
close(): void
}
type IXHRSSEConfig = EventSourceInit & {
  headers?: Record<string, string>;
};
const enum SSEFields {
  EVENT = 'event',
  DATA = 'data',
  ID = 'id',
  RETRY = 'retry',
}
interface AuthService {
  isAuthorized: boolean;
  authToken: AuthToken;
  decodedIdToken: any;
  session: Session;
  partnerUrl: PartnerUrl;

  refreshTokenState: RefreshTokenState;

  logout(reason?: string): Promise<void>;

  exchangeWebViewToken(): Promise<void>;

  refreshToken(): Promise<void>;
}
type AuthToken = {
  idToken: string;
  accessTokenEpa?: string;
};
type Session = {
  isInitiated: boolean;
  init: (config: VtbIdSessionConfig) => void;
  subscribe: (fn: Observer<[Events]>) => () => void;
};
type PartnerUrl = {
  isPartnerAuth: boolean;
  url: string;
};
type RefreshTokenState = {
  addToQueue: ({ resolve, reject }: RequestsQueueItem) => void;
  resolveQueue: (token?: string) => void;
  getIsRefreshing: () => boolean;
  getIdToken: () => Promise<string | undefined>;
};
class Resolver {
constructor(options?: ResolverOptions)
private instances: Map<any, unknown>
private interceptors: Interceptors_1 | undefined
private serviceWatcher<Token extends ServiceToken>(token: Token, instance: ServiceInstance<Token>): ServiceInstance<Token>
resolve<Token extends ServiceToken>(token: Token): ServiceInstance<Token>
override<Token extends ServiceToken>(descriptor: ServiceDescriptor<Token>): void
register<Token extends ServiceToken>(descriptor: ServiceDescriptor<Token>): void
}
class Interceptors_1 {
constructor()
private beforeResolutionInterceptors: Set<InterceptorBeforeResolutionCallback<any>>
private afterResolutionInterceptors: Set<InterceptorAfterResolutionCallback<any>>
private expressionInterceptors: Set<InterceptorExpressionCallback<any>>
executeBeforeResolutionInterceptors<Token extends ServiceToken>(params: InterceptorBeforeResolutionParams<Token>): void
executeAfterResolutionInterceptors<Token extends ServiceToken>(params: InterceptorAfterResolutionParams<Token>): void
executeExpressionInterceptors<Token extends ServiceToken>(params: InterceptorExpressionParams<Token>, stackError: string): void
registerBeforeResolutionInterceptor<Token extends ServiceToken>(cb: InterceptorBeforeResolutionCallback<Token>, options?: InterceptorOptions_1): () => void
registerAfterResolutionInterceptor<Token extends ServiceToken>(cb: InterceptorAfterResolutionCallback<Token>, options?: InterceptorOptions_1): () => void
registerExpressionInterceptor<Token extends ServiceToken>(cb: InterceptorExpressionCallback<Token>, options?: InterceptorOptions_1): () => void
}
type InterceptorBeforeResolutionCallback<Token extends ServiceToken> = (
  params: InterceptorBeforeResolutionParams<Token>,
) => void;
type ServiceToken<Descriptor extends ServiceContainerDescriptor = ServiceContainerDescriptor> = Exclude<
  KeyOf<Descriptor>,
  symbol | number
>;
type InterceptorBeforeResolutionParams<Token extends ServiceToken> = {
  token: Token;
};
type InterceptorAfterResolutionCallback<Token extends ServiceToken> = (
  params: InterceptorAfterResolutionParams<Token>,
) => void;
type InterceptorAfterResolutionParams<Token extends ServiceToken> = {
  token: Token;
  instance: ServiceInstance<Token>;
};
type ServiceInstance<
  Token extends ServiceToken<Descriptor>,
  Descriptor extends ServiceContainerDescriptor = ServiceContainerDescriptor,
> = Descriptor[Token] extends abstract new (...args: any[]) => infer R ? R : Descriptor[Token];
type InterceptorExpressionCallback<Token extends ServiceToken> = (
  params: InterceptorExpressionParams<Token>,
  stackError: string,
) => void;
type InterceptorExpressionParams<Token extends ServiceToken> = {
  token: Token;
  instance: ServiceInstance<Token>;
  expression: Expression;
};
type Expression = {
  kind: SyntaxKind;
  name: string;
};
enum SyntaxKind {
  PropertyAccessExpression = 0,
  CallOrNewExpression = 1,
}
type InterceptorOptions_1 = { once: boolean };
type ResolverOptions = {
  // Строгая аннотация для элементов списка в массиве
  descriptors?: { [key in ServiceToken]: ServiceDescriptor<key> }[ServiceToken][];
  interceptors?: Interceptors_1;
};
type ServiceDescriptor<
  Token extends ServiceToken<Descriptor>,
  Descriptor extends ServiceContainerDescriptor = ServiceContainerDescriptor,
> = {
  instance: ServiceInstance<Token, Descriptor>;
  token: Token;
};
type ServiceContainerOptions = {
  readonly resolver: Resolver;
};
function create<Descriptor extends ServiceContainerDescriptor = ServiceContainerDescriptor>({
  meta,
}: CreateParams): ServiceContainer<Descriptor>
type CreateParams = {
  meta: MetaOptions;
};
export type MetaOptions = {
  app: {
    name: string;
    version: string;
  };
};
export interface Resolver {
  register<Token extends ServiceToken>(descriptor: ServiceDescriptor<Token>): void;

  override<Token extends ServiceToken>(descriptor: ServiceDescriptor<Token>): void;

  resolve<Token extends ServiceToken>(token: Token): ServiceInstance<Token>;
}
export type ServiceContainerCore = {
  HttpClient: typeof HttpClient;
  Analytics: typeof AnalyticsService;
  History: typeof Router<Record<string, any>, RouterHistory<Record<string, any>>>;
  WebView: typeof WebViewAdapter;
  AdminFeatureToggleService: typeof FeatureToggleService;
  CoreSettings: typeof CoreSettingsService;
  Healthchecks: typeof HealthchecksService;
  SettingsDataService: typeof SettingsDataService<CoreSetting | HealthcheckSetting>;
  EventBus: typeof EventBus<MappedType<EventBusCommonEvents>>;
  ToastManager: ToastManager<ToastData>;
  HcmsService: typeof HcmsService;
  PortfolioActive: typeof PortfolioActive;
  PortfolioArchive: typeof PortfolioArchive;
  PortfolioCurrencies: typeof PortfolioCurrencies;
  UserService: typeof UserService;
  LayoutService: typeof LayoutService;
  ModalsService: typeof ModalsService;
  Manifest: typeof Manifest;
  MFLoader: typeof MFLoader;
  ThemeService: typeof ThemeService;
  FingerprintScript: typeof FingerprintOld;
  TechMetricsService: typeof TechMetricsService;
  NavBarService: typeof NavBarService;
  UserSegmentService: typeof UserSegmentService;
  FallbacksService: typeof FallbacksService;
  NativeSettingsService: typeof NativeSettingsService;
  SSEConnector: typeof SSEConnector;
};
}
