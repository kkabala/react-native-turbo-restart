package com.turborestart

import android.app.Activity
import android.content.Intent
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import com.facebook.react.module.annotations.ReactModule

@ReactModule(name = TurboRestartModule.NAME)
class TurboRestartModule(private val reactContext: ReactApplicationContext) :
    ReactContextBaseJavaModule(reactContext) {

    override fun getName(): String = NAME

    @ReactMethod
    fun restart() {
        val activity: Activity = currentActivity ?: return

        activity.runOnUiThread {
            val intent = activity.intent
            val componentName = intent?.component

            if (componentName != null) {
                val restartIntent = Intent.makeRestartActivityTask(componentName)
                activity.startActivity(restartIntent)
                Runtime.getRuntime().exit(0)
            }
        }
    }

    companion object {
        const val NAME = "TurboRestart"
    }
}
