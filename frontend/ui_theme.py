# -*- coding: utf-8 -*-
"""
CrystalView — Professional UI Theme
=====================================
Central place for colours, fonts and widget-styling helpers used
throughout the wxPython desktop application.
"""

import wx


# ═══════════════════════════════════════════════════════════════════════════
# Colour palette
# ═══════════════════════════════════════════════════════════════════════════

class Theme:
    """Hex colour tokens for a clean scientific UI."""

    # Primary — Professional Blue
    PRIMARY       = "#3B82F6"
    PRIMARY_DARK  = "#2563EB"
    PRIMARY_LIGHT = "#DBEAFE"

    # Secondary — Slate
    SECONDARY       = "#64748B"
    SECONDARY_DARK  = "#475569"
    SECONDARY_LIGHT = "#CBD5E1"

    # Accent — Emerald Green
    ACCENT      = "#10B981"
    ACCENT_DARK = "#059669"

    # Backgrounds
    BG_DARK   = "#1E293B"   # Slate 800
    BG_MEDIUM = "#334155"   # Slate 700
    BG_LIGHT  = "#F8FAFC"   # Slate 50
    BG_WHITE  = "#FFFFFF"

    # Panels
    PANEL_BG     = "#F1F5F9"   # Slate 100
    PANEL_HEADER = "#1E293B"   # Slate 800

    # Text
    TEXT_PRIMARY   = "#1E293B"
    TEXT_SECONDARY = "#64748B"
    TEXT_LIGHT     = "#FFFFFF"
    TEXT_DISABLED  = "#94A3B8"
    TEXT_ACCENT    = "#2563EB"

    # Status
    SUCCESS = "#10B981"
    WARNING = "#F59E0B"
    ERROR   = "#EF4444"
    INFO    = "#3B82F6"

    # Borders
    BORDER_LIGHT = "#E2E8F0"
    BORDER_DARK  = "#CBD5E1"
    BORDER_FOCUS = "#3B82F6"

    @classmethod
    def get_wx_color(cls, hex_color: str) -> wx.Colour:
        """Convert a ``#RRGGBB`` string to :class:`wx.Colour`."""
        h = hex_color.lstrip("#")
        return wx.Colour(int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16))


# ═══════════════════════════════════════════════════════════════════════════
# Font presets
# ═══════════════════════════════════════════════════════════════════════════

class Fonts:
    """Commonly used font configurations."""

    @staticmethod
    def get_title_font():
        return wx.Font(14, wx.FONTFAMILY_SWISS, wx.FONTSTYLE_NORMAL, wx.FONTWEIGHT_BOLD)

    @staticmethod
    def get_header_font():
        return wx.Font(12, wx.FONTFAMILY_SWISS, wx.FONTSTYLE_NORMAL, wx.FONTWEIGHT_BOLD)

    @staticmethod
    def get_normal_font():
        return wx.Font(10, wx.FONTFAMILY_SWISS, wx.FONTSTYLE_NORMAL, wx.FONTWEIGHT_NORMAL)

    @staticmethod
    def get_small_font():
        return wx.Font(9, wx.FONTFAMILY_SWISS, wx.FONTSTYLE_NORMAL, wx.FONTWEIGHT_NORMAL)

    @staticmethod
    def get_bold_font():
        return wx.Font(10, wx.FONTFAMILY_SWISS, wx.FONTSTYLE_NORMAL, wx.FONTWEIGHT_BOLD)


# ═══════════════════════════════════════════════════════════════════════════
# Style helpers
# ═══════════════════════════════════════════════════════════════════════════

_BUTTON_STYLES = {
    "primary":   (Theme.PRIMARY, Theme.TEXT_LIGHT),
    "success":   (Theme.SUCCESS, Theme.TEXT_LIGHT),
    "danger":    (Theme.ERROR,   Theme.TEXT_LIGHT),
    "warning":   (Theme.WARNING, Theme.TEXT_PRIMARY),
    "secondary": (Theme.BG_LIGHT, Theme.TEXT_PRIMARY),
}


def style_button(button, style_type="primary"):
    """Apply theme colours and bold font to a button."""
    bg, fg = _BUTTON_STYLES.get(style_type, _BUTTON_STYLES["primary"])
    button.SetBackgroundColour(Theme.get_wx_color(bg))
    button.SetForegroundColour(Theme.get_wx_color(fg))
    button.SetFont(Fonts.get_bold_font())


def style_panel(panel, style_type="light"):
    """Apply a themed background to a panel."""
    mapping = {"light": Theme.PANEL_BG, "dark": Theme.BG_DARK, "white": Theme.BG_WHITE}
    panel.SetBackgroundColour(Theme.get_wx_color(mapping.get(style_type, Theme.PANEL_BG)))


def style_text_ctrl(text_ctrl):
    """Style a text control with the default theme."""
    text_ctrl.SetBackgroundColour(Theme.get_wx_color(Theme.BG_WHITE))
    text_ctrl.SetForegroundColour(Theme.get_wx_color(Theme.TEXT_PRIMARY))
    text_ctrl.SetFont(Fonts.get_normal_font())


def style_static_text(text, style_type="normal"):
    """Style static text as *normal*, *header* or *title*."""
    text.SetForegroundColour(Theme.get_wx_color(Theme.TEXT_PRIMARY))
    fonts = {"header": Fonts.get_header_font, "title": Fonts.get_title_font}
    text.SetFont(fonts.get(style_type, Fonts.get_normal_font)())


def create_section_header(parent, title):
    """Return a styled section-header :class:`wx.StaticText`."""
    header = wx.StaticText(parent, -1, title)
    header.SetFont(Fonts.get_header_font())
    header.SetForegroundColour(Theme.get_wx_color(Theme.PRIMARY_DARK))
    return header


def create_separator(parent):
    """Return a horizontal separator line."""
    return wx.StaticLine(parent, style=wx.LI_HORIZONTAL)


def add_spacer(sizer, size=10):
    """Convenience: add spacing to a sizer."""
    sizer.AddSpacer(size)
