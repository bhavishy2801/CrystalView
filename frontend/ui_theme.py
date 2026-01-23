# -*- coding: utf-8 -*-
"""
EMCD GUI - Professional UI Theme
================================
Clean, elegant theme for scientific applications.
"""

import wx

# ============================================================================
# Color Palette - Professional Scientific Theme
# ============================================================================

class Theme:
    """Professional UI theme - Clean and Elegant"""
    
    # Primary Colors - Professional Blue
    PRIMARY = "#3B82F6"           # Clean Blue
    PRIMARY_DARK = "#2563EB"      # Deeper Blue
    PRIMARY_LIGHT = "#DBEAFE"     # Light Blue Tint
    
    # Secondary Colors - Slate
    SECONDARY = "#64748B"         # Slate
    SECONDARY_DARK = "#475569"
    SECONDARY_LIGHT = "#CBD5E1"
    
    # Accent Colors
    ACCENT = "#10B981"            # Emerald Green
    ACCENT_DARK = "#059669"
    
    # Background Colors
    BG_DARK = "#1E293B"           # Slate 800
    BG_MEDIUM = "#334155"         # Slate 700
    BG_LIGHT = "#F8FAFC"          # Slate 50
    BG_WHITE = "#FFFFFF"
    
    # Panel Colors
    PANEL_BG = "#F1F5F9"          # Slate 100
    PANEL_HEADER = "#1E293B"      # Slate 800
    
    # Text Colors
    TEXT_PRIMARY = "#1E293B"       # Slate 800
    TEXT_SECONDARY = "#64748B"     # Slate 500
    TEXT_LIGHT = "#FFFFFF"
    TEXT_DISABLED = "#94A3B8"      # Slate 400
    TEXT_ACCENT = "#2563EB"        # Blue 600
    
    # Status Colors
    SUCCESS = "#10B981"           # Emerald 500
    WARNING = "#F59E0B"           # Amber 500
    ERROR = "#EF4444"             # Red 500
    INFO = "#3B82F6"              # Blue 500
    
    # Border Colors
    BORDER_LIGHT = "#E2E8F0"      # Slate 200
    BORDER_DARK = "#CBD5E1"       # Slate 300
    BORDER_FOCUS = "#3B82F6"
    
    @classmethod
    def get_wx_color(cls, hex_color):
        """Convert hex color to wx.Colour"""
        hex_color = hex_color.lstrip('#')
        r = int(hex_color[0:2], 16)
        g = int(hex_color[2:4], 16)
        b = int(hex_color[4:6], 16)
        return wx.Colour(r, g, b)


# ============================================================================
# Font Styles
# ============================================================================

class Fonts:
    """Font configurations"""
    
    @staticmethod
    def get_title_font():
        """Large title font"""
        return wx.Font(14, wx.FONTFAMILY_SWISS, wx.FONTSTYLE_NORMAL, wx.FONTWEIGHT_BOLD)
    
    @staticmethod
    def get_header_font():
        """Section header font"""
        return wx.Font(12, wx.FONTFAMILY_SWISS, wx.FONTSTYLE_NORMAL, wx.FONTWEIGHT_BOLD)
    
    @staticmethod
    def get_normal_font():
        """Normal text font"""
        return wx.Font(10, wx.FONTFAMILY_SWISS, wx.FONTSTYLE_NORMAL, wx.FONTWEIGHT_NORMAL)
    
    @staticmethod
    def get_small_font():
        """Small text font"""
        return wx.Font(9, wx.FONTFAMILY_SWISS, wx.FONTSTYLE_NORMAL, wx.FONTWEIGHT_NORMAL)
    
    @staticmethod
    def get_bold_font():
        """Bold normal font"""
        return wx.Font(10, wx.FONTFAMILY_SWISS, wx.FONTSTYLE_NORMAL, wx.FONTWEIGHT_BOLD)


# ============================================================================
# Style Helpers
# ============================================================================

def style_button(button, style_type="primary"):
    """Apply modern styling to a button"""
    if style_type == "primary":
        button.SetBackgroundColour(Theme.get_wx_color(Theme.PRIMARY))
        button.SetForegroundColour(Theme.get_wx_color(Theme.TEXT_LIGHT))
    elif style_type == "success":
        button.SetBackgroundColour(Theme.get_wx_color(Theme.SUCCESS))
        button.SetForegroundColour(Theme.get_wx_color(Theme.TEXT_LIGHT))
    elif style_type == "danger":
        button.SetBackgroundColour(Theme.get_wx_color(Theme.ERROR))
        button.SetForegroundColour(Theme.get_wx_color(Theme.TEXT_LIGHT))
    elif style_type == "warning":
        button.SetBackgroundColour(Theme.get_wx_color(Theme.WARNING))
        button.SetForegroundColour(Theme.get_wx_color(Theme.TEXT_PRIMARY))
    elif style_type == "secondary":
        button.SetBackgroundColour(Theme.get_wx_color(Theme.BG_LIGHT))
        button.SetForegroundColour(Theme.get_wx_color(Theme.TEXT_PRIMARY))
    
    button.SetFont(Fonts.get_bold_font())


def style_panel(panel, style_type="light"):
    """Apply modern styling to a panel"""
    if style_type == "light":
        panel.SetBackgroundColour(Theme.get_wx_color(Theme.PANEL_BG))
    elif style_type == "dark":
        panel.SetBackgroundColour(Theme.get_wx_color(Theme.BG_DARK))
    elif style_type == "white":
        panel.SetBackgroundColour(Theme.get_wx_color(Theme.BG_WHITE))


def style_text_ctrl(text_ctrl):
    """Apply modern styling to a text control"""
    text_ctrl.SetBackgroundColour(Theme.get_wx_color(Theme.BG_WHITE))
    text_ctrl.SetForegroundColour(Theme.get_wx_color(Theme.TEXT_PRIMARY))
    text_ctrl.SetFont(Fonts.get_normal_font())


def style_static_text(text, style_type="normal"):
    """Apply modern styling to static text"""
    text.SetForegroundColour(Theme.get_wx_color(Theme.TEXT_PRIMARY))
    if style_type == "header":
        text.SetFont(Fonts.get_header_font())
    elif style_type == "title":
        text.SetFont(Fonts.get_title_font())
    else:
        text.SetFont(Fonts.get_normal_font())


def create_section_header(parent, title):
    """Create a styled section header"""
    header = wx.StaticText(parent, -1, title)
    header.SetFont(Fonts.get_header_font())
    header.SetForegroundColour(Theme.get_wx_color(Theme.PRIMARY_DARK))
    return header


def create_separator(parent):
    """Create a horizontal separator line"""
    line = wx.StaticLine(parent, style=wx.LI_HORIZONTAL)
    return line


def add_spacer(sizer, size=10):
    """Add spacing to a sizer"""
    sizer.AddSpacer(size)
