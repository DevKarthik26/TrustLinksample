"use client";

import { useState, useEffect } from "react";

export default function FloatingWhatsApp() {
  const [isVisible, setIsVisible] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  const whatsappNumber = "97145678901"; // UAE format without +
  const defaultMessage = "Hello Trust Link, I'm interested in your heavy equipment parts. Please assist me.";

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(defaultMessage)}`;

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50" aria-label="WhatsApp chat">
      {/* Expanded chat preview */}
      <div
        className={`absolute bottom-16 right-0 w-80 bg-white rounded-2xl shadow-[0_20px_40px_-12px_rgba(0,0,0,0.15)] border border-gray-mid p-4 transform transition-all duration-300 opacity-0 pointer-events-none ${isExpanded ? "opacity-100 pointer-events-auto translate-y-0" : "opacity-0 translate-y-4"}`}
        role="dialog"
        aria-label="WhatsApp chat preview"
      >
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.454.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.611-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.67m-6.809-2.81c.792-1.215 1.123-2.656 1.121-3.078-.003-.443-.453-.791-.793-.791-.353 0-.789.376-1.014.791-.414.766-.772 2.273-.87 2.949-.074.493-.046.827.173.968.231.149 2.009 1.317 2.53 1.472.502.148.82-.126.932-.372.117-.232.15-.673.06-.967-.08-.288-.385-.578-.66-.757z"/>
            </svg>
          </div>
          <div>
            <p className="font-semibold text-primary-dark">Trust Link</p>
            <p className="text-sm text-green-600">Typically replies within an hour</p>
          </div>
        </div>
        <p className="text-gray-dark text-sm mb-4">How can we help with your parts inquiry today?</p>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full bg-green-500 text-white text-center py-3 rounded-xl font-semibold hover:bg-green-600 transition-colors"
        >
          Chat on WhatsApp
        </a>
      </div>

      {/* Floating button */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-14 h-14 rounded-full bg-green-500 shadow-[0_8px_20px_-4px_rgba(37,211,102,0.4)] flex items-center justify-center text-white transition-all duration-300 hover:scale-110 hover:shadow-[0_12px_28px_-4px_rgba(37,211,102,0.5)] focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
        aria-label={isExpanded ? "Close WhatsApp chat" : "Open WhatsApp chat"}
        aria-expanded={isExpanded}
      >
        {isExpanded ? (
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.454.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.611-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.67m-6.809-2.81c.792-1.215 1.123-2.656 1.121-3.078-.003-.443-.453-.791-.793-.791-.353 0-.789.376-1.014.791-.414.766-.772 2.273-.87 2.949-.074.493-.046.827.173.968.231.149 2.009 1.317 2.53 1.472.502.148.82-.126.932-.372.117-.232.15-.673.06-.967-.08-.288-.385-.578-.66-.757z"/>
          </svg>
        )}
      </button>

      {/* Pulse animation ring */}
      <div className="absolute -inset-3 border-2 border-green-500/30 rounded-full animate-ping opacity-75" aria-hidden="true" />
    </div>
  );
}