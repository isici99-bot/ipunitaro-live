{ pkgs }: {
  deps = [
    pkgs.nodejs-18_x
    pkgs.nodePackages.typescript
    pkgs.nodePackages.typescript-language-server
    pkgs.nodePackages.vite
    pkgs.nodePackages.tsx
    pkgs.esbuild
    pkgs.openjdk17
  ];
  
  env = {
    LD_LIBRARY_PATH = pkgs.lib.makeLibraryPath [
      # Add any additional libraries needed
    ];
    # Android SDK는 로컬 개발환경에서만 필요
    ANDROID_DEVELOPMENT = "false";
  };
}