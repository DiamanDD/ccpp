declare namespace NodeJS {
  interface ProcessEnv {
    BUNDLE_ANALYZE?: 'true' | 'false';
    CUSTOM_ROUTES?: 'true' | 'false';
    DEV_HOST?: string;
    FAST_REFRESH?: 'true' | 'false';
    FEDERATION_OPTIONS?: string;
    HOST_MASK?: string;
    HOST_REMOTE_CHUNK_NAME?: string;
    HOST_RUNTIME_CHUNK_NAME?: string;
    HOST_URL?: string;
    HTTPS?: 'true' | 'false';
    IMAGE_INLINE_SIZE_LIMIT?: string;
    MF_TYPES_GROUPS?: string;
    MOCK_AUTH?: 'true' | 'false';
    NODE_ENV: 'development' | 'production' | 'standalone';
    OPEN_IN_BROWSER?: 'true' | 'false';
    PORT?: string;
    PROXY_HCMS_TARGET?: string;
    PROXY_MF_ALIASES?: string;
    PROXY_MF_STATIC?: string;
    PROXY_TARGET?: string;
    SOURCE_MAP?: 'true' | 'false';
    SSL_CRT_FILE?: string;
    SSL_KEY_FILE?: string;
    STANDALONE_AUTH?: 'true' | 'false';
    STANDALONE_PASSWORD?: string;
    STANDALONE_USERNAME?: string;
    // можно расширить другими переменными...
  }
}

declare const __IS_PROD__: boolean;
declare const __IS_STANDALONE_AUTH__: boolean;
declare const __HOST_VERSION__: string;
declare const __STANDALONE_PASSWORD__: string | undefined;
declare const __STANDALONE_USERNAME__: string | undefined;

declare const _hcmsTarget: string;
declare const _projectName: string;
declare const _runningMode: string;

declare module '*.gif' {
  const src: string;
  export default src;
}

declare module '*.jpg' {
  const src: string;
  export default src;
}

declare module '*.jpeg' {
  const src: string;
  export default src;
}

declare module '*.png' {
  const src: string;
  export default src;
}

declare module '*.svg' {
  import React from 'react';

  const ReactComponent: React.FunctionComponent<React.SVGProps<SVGSVGElement> & { title?: string }>;

  export default ReactComponent;
}

declare module '*.svg?url' {
  const src: string;
  export default src;
}

declare module '*.md' {
  const value: string;
  export default value;
}
