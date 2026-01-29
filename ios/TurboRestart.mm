#import "TurboRestart.h"

#ifdef RCT_NEW_ARCH_ENABLED

#import <React/RCTBridge.h>
#import <React/RCTReloadCommand.h>

@implementation TurboRestart

RCT_EXPORT_MODULE()

- (void)restart {
    dispatch_async(dispatch_get_main_queue(), ^{
        RCTTriggerReloadCommandListeners(@"TurboRestart");
    });
}

- (std::shared_ptr<facebook::react::TurboModule>)getTurboModule:
    (const facebook::react::ObjCTurboModule::InitParams &)params
{
    return std::make_shared<facebook::react::NativeTurboRestartSpecJSI>(params);
}

@end

#endif
